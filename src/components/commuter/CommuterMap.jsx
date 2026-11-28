import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  createTransitTileLayer,
  normalizeCoord,
  createNumberedStopMarker,
  createLayeredPolyline,
  setupMapResizeObserver,
  CROWDING_COLORS,
  LEG_COLORS
} from '../../utils/mapConfig.js';
import {
  resolveStretchesRoadGeometry,
  fetchRoadGeometry,
  haversineDistanceKm
} from '../../utils/mapRouting.js';
import { useSettings } from '../../context/SettingsContext.jsx';

/**
 * CommuterMap Component
 * Built for crystal-clear readability for first-time and elderly riders:
 * 1. Numbered stops (1, 2, 3, 4...) in exact travel sequence along road-snapped paths.
 * 2. Distinct leg colors when switching buses (Green Bus 1 -> Amber ⇄ Switch Pin -> Blue Bus 2).
 * 3. Stop popups & clickable bottom Stop Strip showing Stop #, Bus No, Time, and Platform/Bay.
 */
export function CommuterMap({
  origin = 'Anand Vihar',
  destination = 'Mandi House',
  selectedRoute = null,
  stretches = [],
  selectedStretch = null,
  onSelectStretch = null,
  height = '460px',
  className = ''
}) {
  const { formatTime, t } = useSettings();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const previewLayerRef = useRef(null);
  const stretchLayersRef = useRef({});
  const polylineListRef = useRef([]);
  const stopMarkersRef = useRef({});
  const stopPillRefs = useRef({});
  const routeBoundsRef = useRef(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Google Maps-style Route Preview Mode state
  const [isPreviewActive, setIsPreviewActive] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // 1. Initialize Leaflet Map with keyless OSM + Esri toggle
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [28.6258, 77.2241],
        zoom: 12,
        minZoom: 9,
        maxZoom: 18,
        zoomControl: true
      });

      createTransitTileLayer(map);

      const layerGroup = L.layerGroup().addTo(map);
      const previewLayer = L.layerGroup().addTo(map);
      layerGroupRef.current = layerGroup;
      previewLayerRef.current = previewLayer;
      mapInstanceRef.current = map;
      setIsMapReady(true);
    }

    const map = mapInstanceRef.current;
    const container = mapContainerRef.current;
    const cleanupResize = setupMapResizeObserver(map, container);

    return () => {
      cleanupResize();
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const stopTimeline = Array.isArray(selectedRoute?.stopTimeline) ? selectedRoute.stopTimeline : [];
  const buses = Array.isArray(selectedRoute?.buses) && selectedRoute.buses.length > 0
    ? selectedRoute.buses
    : (selectedRoute?.busBadge ? [selectedRoute.busBadge] : []);
  const hasTransfer = (selectedRoute?.transfers || 0) > 0 && buses.length > 1;

  // 2. Render route legs, road geometry, and numbered stops (1 -> 2 -> 3...)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup || !isMapReady) return;

    let isCancelled = false;

    const renderMapRoute = async () => {
      layerGroup.clearLayers();
      stretchLayersRef.current = {};
      stopMarkersRef.current = {};

      const oCoords = normalizeCoord(selectedRoute?.origin_coords, origin);
      const dCoords = normalizeCoord(selectedRoute?.destination_coords, destination);

      const activeStretches = (selectedRoute?.stretches && selectedRoute.stretches.length > 0)
        ? selectedRoute.stretches
        : (stretches && stretches.length > 0 ? stretches : []);
      polylineListRef.current = [];

      // Case A: No route selected yet -> show Start (1) and End (2) along road
      if (!selectedRoute && activeStretches.length === 0) {
        const m1 = createNumberedStopMarker(oCoords, {
          number: 1,
          stopName: origin,
          action: 'board',
          tooltipExtra: 'Start here'
        });
        const m2 = createNumberedStopMarker(dCoords, {
          number: 2,
          stopName: destination,
          action: 'alight',
          tooltipExtra: 'Destination'
        });
        layerGroup.addLayer(m1);
        layerGroup.addLayer(m2);

        const { casingPoly, routePoly } = createLayeredPolyline([oCoords, dCoords], LEG_COLORS[0], 5);
        layerGroup.addLayer(casingPoly);
        layerGroup.addLayer(routePoly);

        try {
          map.fitBounds(L.latLngBounds([oCoords, dCoords]), { padding: [55, 55], maxZoom: 15 });
        } catch {
          map.setView(oCoords, 12);
        }

        fetchRoadGeometry([oCoords, dCoords]).then((roadCoords) => {
          if (!isCancelled && roadCoords && roadCoords.length > 1) {
            casingPoly.setLatLngs(roadCoords);
            routePoly.setLatLngs(roadCoords);
            try {
              map.fitBounds(L.latLngBounds(roadCoords), { padding: [55, 55], maxZoom: 15 });
            } catch {}
          }
        }).catch(() => {});

        return;
      }

      // Case B: Render ordered stretches with distinct color per bus leg
      const initialStretches = activeStretches.map((st, idx) => {
        const fromName = st.from_stop_name || st.start_stop || (idx === 0 ? origin : 'Stop');
        const toName = st.to_stop_name || st.end_stop || (idx === activeStretches.length - 1 ? destination : 'Next Stop');
        const fromCoord = normalizeCoord(st.from_coords || st.fromCoord, fromName);
        const toCoord = normalizeCoord(st.to_coords || st.toCoord, toName);
        const directDist = haversineDistanceKm(fromCoord, toCoord) * 1.25;

        return {
          ...st,
          from_stop_name: fromName,
          to_stop_name: toName,
          fromCoord,
          toCoord,
          distanceKm: st.distanceKm || st.distance_km || Math.max(0.4, parseFloat(directDist.toFixed(1))),
          roadCoords: [fromCoord, toCoord]
        };
      });

      const polylineMap = new Map();
      const allRoutePoints = [];

      initialStretches.forEach((st, idx) => {
        const legIdx = st.legIndex !== undefined ? st.legIndex : 0;
        const legColor = hasTransfer
          ? (LEG_COLORS[legIdx % LEG_COLORS.length])
          : (
              (st.crowding_level || '').toUpperCase().includes('CROWD')
                ? CROWDING_COLORS.CROWDED
                : (st.crowding_level || '').toUpperCase().includes('STAND')
                  ? CROWDING_COLORS.STANDING_ROOM
                  : LEG_COLORS[0]
            );

        allRoutePoints.push(st.fromCoord, st.toCoord);

        const { casingPoly, routePoly } = createLayeredPolyline([st.fromCoord, st.toCoord], legColor, 5.5);
        layerGroup.addLayer(casingPoly);

        const depLabel = st.depart_time ? formatTime(st.depart_time) : '';
        const arrLabel = st.arrive_time ? formatTime(st.arrive_time) : '';
        const timeRange = depLabel && arrLabel ? `${depLabel} -> ${arrLabel}` : '';

        const popupHtml = `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12.5px; line-height: 1.45; min-width: 215px; padding: 2px;">
            <div style="font-weight: 700; color: #0F172A; font-size: 13px; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-bottom: 6px;">
              ${st.from_stop_name} &rarr; ${st.to_stop_name}
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #64748B;">Bus:</span>
              <span style="font-weight: 700; color: ${legColor};">${st.route || selectedRoute?.busBadge || 'DTC Bus'}</span>
            </div>
            ${timeRange ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <span style="color: #64748B;">Time:</span>
                <span style="font-weight: 600; color: #0F172A;">${timeRange}</span>
              </div>
            ` : ''}
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #64748B;">Distance:</span>
              <span style="font-weight: 600; color: #334155;">${st.distanceKm} km</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
              <span style="color: #64748B;">Seats:</span>
              <span style="font-weight: 700; color: ${st.crowding_color || legColor};">${st.crowding_label || 'Seats Available'}</span>
            </div>
          </div>
        `;

        routePoly.bindPopup(popupHtml);
        routePoly.on('click', () => {
          if (onSelectStretch) onSelectStretch(st);
        });
        layerGroup.addLayer(routePoly);

        const stretchKey = `${st.from_stop_name}_${st.to_stop_name}`;
        stretchLayersRef.current[stretchKey] = {
          poly: routePoly,
          bounds: L.latLngBounds([st.fromCoord, st.toCoord])
        };
        polylineListRef.current.push({
          idx,
          fromName: st.from_stop_name,
          toName: st.to_stop_name,
          fromCoord: st.fromCoord,
          toCoord: st.toCoord,
          casingPoly,
          routePoly,
          legColor
        });
        polylineMap.set(idx, { casingPoly, routePoly, stretchKey });
      });

      // Plot Numbered Stops (1, 2, 3, 4...)
      if (stopTimeline.length >= 2) {
        stopTimeline.forEach((st) => {
          const coord = normalizeCoord(st.coords, st.stopName);
          allRoutePoints.push(coord);

          const legColor = LEG_COLORS[(st.legIndex || 0) % LEG_COLORS.length];
          const timeText = st.arriveTime && st.departTime && st.arriveTime !== st.departTime
            ? `Arrive ${formatTime(st.arriveTime)} · Leave ${formatTime(st.departTime)}`
            : (st.displayTime ? formatTime(st.displayTime) : '');

          const extra = st.action === 'transfer'
            ? `Get off ${st.fromBus}, wait ~${st.waitMin || 4} min, board ${st.toBus}`
            : (st.landmark || '');

          const marker = createNumberedStopMarker(coord, {
            number: st.stopNumber,
            stopName: st.stopName,
            timeText,
            platform: st.platform,
            busRoute: st.busRoute,
            action: st.action,
            color: legColor,
            tooltipExtra: extra
          });
          layerGroup.addLayer(marker);
          stopMarkersRef.current[st.stopNumber] = { marker, coord };
        });
      } else {
        // Fallback Start & End numbered pins
        const originCoord = initialStretches[0]?.fromCoord || oCoords;
        const destCoord = initialStretches[initialStretches.length - 1]?.toCoord || dCoords;
        const m1 = createNumberedStopMarker(originCoord, {
          number: 1,
          stopName: origin,
          action: 'board',
          busRoute: selectedRoute?.busBadge,
          timeText: selectedRoute?.depTime ? formatTime(selectedRoute.depTime) : ''
        });
        const m2 = createNumberedStopMarker(destCoord, {
          number: 2,
          stopName: destination,
          action: 'alight',
          busRoute: selectedRoute?.busBadge,
          timeText: selectedRoute?.arrTime ? formatTime(selectedRoute.arrTime) : ''
        });
        layerGroup.addLayer(m1);
        layerGroup.addLayer(m2);
      }

      if (allRoutePoints.length > 1) {
        try {
          const bounds = L.latLngBounds(allRoutePoints);
          routeBoundsRef.current = bounds;
          map.fitBounds(bounds, { padding: [55, 65], maxZoom: 15 });
        } catch {
          map.setView(oCoords, 13);
        }
      }

      setTimeout(() => {
        try { map.invalidateSize(); } catch {}
      }, 180);

      // Non-blocking road-snapped geometry upgrade via OSRM
      try {
        const resolvedStretches = await resolveStretchesRoadGeometry(activeStretches, origin, destination);
        if (isCancelled) return;

        const updatedPoints = [];
        resolvedStretches.forEach((st, idx) => {
          const refs = polylineMap.get(idx);
          if (refs && Array.isArray(st.roadCoords) && st.roadCoords.length > 1) {
            refs.casingPoly.setLatLngs(st.roadCoords);
            refs.routePoly.setLatLngs(st.roadCoords);
            st.roadCoords.forEach((pt) => updatedPoints.push(pt));
            if (stretchLayersRef.current[refs.stretchKey]) {
              stretchLayersRef.current[refs.stretchKey].bounds = L.latLngBounds(st.roadCoords);
            }
          }
        });

        if (updatedPoints.length > 1) {
          try {
            const roadBounds = L.latLngBounds(updatedPoints);
            routeBoundsRef.current = roadBounds;
            map.fitBounds(roadBounds, { padding: [55, 65], maxZoom: 15 });
          } catch {}
        }
      } catch {
        // Straight-line road fallback already visible
      }
    };

    renderMapRoute();

    return () => {
      isCancelled = true;
    };
  }, [selectedRoute, stretches, origin, destination, isMapReady]);

  // 3. Zoom & Popup on Selected Stretch click
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedStretch) return;

    const fromName = selectedStretch.from_stop_name || selectedStretch.start_stop || selectedStretch.from;
    const toName = selectedStretch.to_stop_name || selectedStretch.end_stop || selectedStretch.to;
    const stretchKey = `${fromName}_${toName}`;

    const match = stretchLayersRef.current[stretchKey] ||
      Object.entries(stretchLayersRef.current).find(([k]) => k.includes(fromName) || k.includes(toName))?.[1];

    if (match && match.bounds) {
      map.fitBounds(match.bounds, { padding: [55, 55], maxZoom: 15 });
      if (match.poly && match.poly.openPopup) {
        setTimeout(() => match.poly.openPopup(), 120);
      }
    }
  }, [selectedStretch]);

  // Reset Preview Mode when selected route changes
  useEffect(() => {
    setIsPreviewActive(false);
    setIsAutoPlaying(false);
    setPreviewIdx(0);
    if (previewLayerRef.current) {
      previewLayerRef.current.clearLayers();
    }
  }, [selectedRoute]);

  // Auto-play timer (every 2.2s) in Route Preview Mode
  useEffect(() => {
    if (!isPreviewActive || !isAutoPlaying || stopTimeline.length < 2) return;
    const timer = setInterval(() => {
      setPreviewIdx((prev) => {
        if (prev >= stopTimeline.length - 1) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [isPreviewActive, isAutoPlaying, stopTimeline.length]);

  // Smooth Stop-by-Stop Glide, Pulse Marker, Directional Arrow & Active Stretch Highlight
  useEffect(() => {
    const map = mapInstanceRef.current;
    const previewLayer = previewLayerRef.current;
    if (!map || !previewLayer) return;

    previewLayer.clearLayers();

    if (!isPreviewActive || stopTimeline.length === 0) {
      // Restore normal stretch opacity/weight
      polylineListRef.current.forEach((p) => {
        try {
          p.routePoly.setStyle({ opacity: 0.92, weight: 5.5 });
          p.casingPoly.setStyle({ opacity: 0.85, weight: 8.5 });
        } catch {}
      });
      return;
    }

    const clampedIdx = Math.max(0, Math.min(stopTimeline.length - 1, previewIdx));
    const activeStop = stopTimeline[clampedIdx];
    const entry = stopMarkersRef.current[activeStop.stopNumber];
    const coord = entry?.coord || normalizeCoord(activeStop.coords, activeStop.stopName);

    // 1. Smoothly glide map to active stop
    try {
      map.flyTo(coord, 15, { duration: 0.65 });
    } catch {}

    // 2. Pulse highlight ring around active stop
    const legColor = LEG_COLORS[(activeStop.legIndex || 0) % LEG_COLORS.length];
    const pulseRing = L.circleMarker(coord, {
      radius: 18,
      color: legColor,
      weight: 3,
      opacity: 0.85,
      fillColor: legColor,
      fillOpacity: 0.22
    });
    previewLayer.addLayer(pulseRing);

    // 3. Highlight active stretch brighter than inactive stretches + directional arrow
    const nextStop = stopTimeline[Math.min(stopTimeline.length - 1, clampedIdx + 1)];
    const prevStop = stopTimeline[Math.max(0, clampedIdx - 1)];
    const segFrom = clampedIdx < stopTimeline.length - 1 ? activeStop : prevStop;
    const segTo = clampedIdx < stopTimeline.length - 1 ? nextStop : activeStop;

    polylineListRef.current.forEach((p) => {
      const isMatch =
        (p.fromName && segFrom?.stopName && p.fromName.toLowerCase().includes(segFrom.stopName.toLowerCase())) ||
        (p.toName && segTo?.stopName && p.toName.toLowerCase().includes(segTo.stopName.toLowerCase()));
      try {
        p.routePoly.setStyle({ opacity: isMatch ? 1 : 0.3, weight: isMatch ? 7 : 4 });
        p.casingPoly.setStyle({ opacity: isMatch ? 0.95 : 0.25, weight: isMatch ? 10 : 6 });
      } catch {}
    });

    if (segFrom && segTo && segFrom.stopNumber !== segTo.stopNumber) {
      const c1 = stopMarkersRef.current[segFrom.stopNumber]?.coord || normalizeCoord(segFrom.coords, segFrom.stopName);
      const c2 = stopMarkersRef.current[segTo.stopNumber]?.coord || normalizeCoord(segTo.coords, segTo.stopName);
      const midLat = (c1[0] + c2[0]) / 2;
      const midLng = (c1[1] + c2[1]) / 2;
      const angleDeg = (Math.atan2(c2[1] - c1[1], c2[0] - c1[0]) * 180) / Math.PI;
      const arrowIcon = L.divIcon({
        className: 'preview-direction-arrow',
        html: `<div style="transform: rotate(${angleDeg - 90}deg); width: 22px; height: 22px; border-radius: 50%; background: ${legColor}; color: #fff; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 900; border: 2px solid #fff; box-shadow: 0 2px 6px rgba(0,0,0,0.35);">&rarr;</div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });
      previewLayer.addLayer(L.marker([midLat, midLng], { icon: arrowIcon, interactive: false }));
    }

    // 4. Scroll matching bottom stop pill into view
    const pillEl = stopPillRefs.current[activeStop.stopNumber];
    if (pillEl && pillEl.scrollIntoView) {
      try {
        pillEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch {}
    }
  }, [isPreviewActive, previewIdx, stopTimeline]);

  const handleRecenterMap = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    if (routeBoundsRef.current) {
      try {
        map.flyToBounds(routeBoundsRef.current, { padding: [45, 45], duration: 0.6, maxZoom: 15 });
        return;
      } catch {}
    }
    map.flyTo([28.6258, 77.2241], 12, { duration: 0.6 });
  };

  const handleExitPreview = () => {
    setIsPreviewActive(false);
    setIsAutoPlaying(false);
    handleRecenterMap();
  };

  const handleFocusStop = (stopNumber, idx) => {
    if (typeof idx === 'number' && stopTimeline.length >= 2) {
      setIsPreviewActive(true);
      setIsAutoPlaying(false);
      setPreviewIdx(idx);
      return;
    }
    const map = mapInstanceRef.current;
    const entry = stopMarkersRef.current[stopNumber];
    if (!map || !entry) return;
    map.flyTo(entry.coord, 15, { duration: 0.65 });
    setTimeout(() => {
      try { entry.marker.openPopup(); } catch {}
    }, 180);
  };

  // Active Preview step data for floating top banner
  const activePreviewStop = isPreviewActive && stopTimeline.length > 0
    ? stopTimeline[Math.max(0, Math.min(stopTimeline.length - 1, previewIdx))]
    : null;
  const nextPreviewStop = isPreviewActive && stopTimeline.length > 0
    ? stopTimeline[Math.min(stopTimeline.length - 1, previewIdx + 1)]
    : null;
  const activeStretchMeta = activePreviewStop && Array.isArray(selectedRoute?.stretches)
    ? selectedRoute.stretches.find((s) =>
        (s.from_stop_name && activePreviewStop.stopName && s.from_stop_name.toLowerCase().includes(activePreviewStop.stopName.toLowerCase())) ||
        (s.to_stop_name && activePreviewStop.stopName && s.to_stop_name.toLowerCase().includes(activePreviewStop.stopName.toLowerCase()))
      ) || selectedRoute.stretches[0]
    : null;
  const rawPreviewCrowd = (activeStretchMeta?.crowding_level || selectedRoute?.crowding_pill || 'GREEN').toUpperCase();
  const isCrowdRed = rawPreviewCrowd.includes('CROWD') || rawPreviewCrowd === 'RED';
  const isCrowdAmber = rawPreviewCrowd.includes('STAND') || rawPreviewCrowd === 'AMBER' || rawPreviewCrowd.includes('MODERATE');
  const previewCrowdLabel = isCrowdRed ? t('crowded') : isCrowdAmber ? t('standing_room') : t('seats_available');
  const previewCrowdColor = isCrowdRed ? '#DC2626' : isCrowdAmber ? '#D97706' : '#16A34A';
  const previewCrowdBg = isCrowdRed ? 'rgba(220,38,38,0.12)' : isCrowdAmber ? 'rgba(217,119,6,0.12)' : 'rgba(22,163,74,0.12)';

  return (
    <div
      className={`commuter-map-wrapper ${className}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: height || '100%',
        minHeight: '420px',
        backgroundColor: 'var(--bg-card)',
        position: 'relative'
      }}
    >
      {/* Top Plain-Language Map Legend Bar + Route Preview Trigger */}
      <div
        dir="ltr"
        style={{
          padding: '8px 14px',
          backgroundColor: 'var(--bg-subtle)',
          borderBottom: '1px solid var(--border-line)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '11.5px',
          color: 'var(--text-primary)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 700 }}>
            {t('map_route_flow') || 'Map Guide:'}
          </span>
          {hasTransfer ? (
            <>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
                <span style={{ width: '14px', height: '4px', backgroundColor: LEG_COLORS[0], borderRadius: '2px' }} />
                <span>1st: {buses[0]}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 700, color: '#D97706' }}>
                <span>⇄</span>
                <span>{t('switch_here') || 'Switch at'} {selectedRoute?.transferStopName || 'Hub'}</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
                <span style={{ width: '14px', height: '4px', backgroundColor: LEG_COLORS[1], borderRadius: '2px' }} />
                <span>2nd: {buses[1]}</span>
              </span>
            </>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
              <span style={{ width: '14px', height: '4px', backgroundColor: LEG_COLORS[0], borderRadius: '2px' }} />
              <span>{buses[0] || 'Direct Bus'} ({t('direct_no_change') || 'Direct - No Bus Change'})</span>
            </span>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {t('tap_stop_number') || 'Tap any numbered stop (1, 2, 3...) for timing & stand'}
          </span>

          {stopTimeline.length >= 2 && (
            <button
              type="button"
              onClick={() => {
                if (isPreviewActive) {
                  handleExitPreview();
                } else {
                  setPreviewIdx(0);
                  setIsPreviewActive(true);
                  setIsAutoPlaying(false);
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold active:scale-95 transition-all"
              style={{
                backgroundColor: isPreviewActive ? '#DC2626' : 'var(--btn-bg)',
                color: isPreviewActive ? '#FFFFFF' : 'var(--btn-text)',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <span>{isPreviewActive ? '×' : '▶'}</span>
              <span>{isPreviewActive ? (t('exit_preview_btn') || 'Exit') : (t('preview_route_btn') || 'Preview')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Leaflet Canvas + Floating Top Banner + Bottom-Right Controls */}
      <div style={{ position: 'relative', flex: 1, minHeight: '340px', width: '100%' }}>
        <div
          ref={mapContainerRef}
          dir="ltr"
          style={{
            width: '100%',
            height: '100%',
            minHeight: '340px',
            position: 'relative',
            backgroundColor: 'var(--bg-subtle)'
          }}
          role="region"
          aria-label="Delhi Bus Route Stop-by-Stop Map"
        />

        {/* Floating Top Step Banner in Route Preview Mode */}
        {isPreviewActive && activePreviewStop && (
          <div
            dir="ltr"
            className="z-[400] shadow-lg"
            style={{
              position: 'absolute',
              top: '12px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'calc(100% - 76px)',
              maxWidth: '520px',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-line)',
              borderRadius: '12px',
              padding: '10px 14px',
              zIndex: 400,
              display: 'flex',
              flexDirection: 'column',
              gap: '4px'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--text-muted)' }}>
                  {t('stop_label') || 'Stop'} {previewIdx + 1} {t('of_label') || 'of'} {stopTimeline.length}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '2px 8px',
                    borderRadius: '6px',
                    backgroundColor: activePreviewStop.action === 'transfer' ? '#D97706' : 'var(--btn-bg)',
                    color: activePreviewStop.action === 'transfer' ? '#FFFFFF' : 'var(--btn-text)'
                  }}
                >
                  {activePreviewStop.action === 'transfer'
                    ? `${t('switch_here') || 'Switch at'} ${activePreviewStop.stopName} -> ${activePreviewStop.toBus || buses[1] || 'Bus'}`
                    : (activePreviewStop.busRoute || buses[0] || 'DTC Bus')}
                </span>
              </div>

              <button
                type="button"
                onClick={handleExitPreview}
                style={{
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-line)',
                  color: 'var(--text-primary)',
                  borderRadius: '6px',
                  padding: '2px 8px',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                × {t('exit_preview_btn') || 'Exit'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {nextPreviewStop && nextPreviewStop.stopNumber !== activePreviewStop.stopNumber
                  ? `${activePreviewStop.stopName} -> ${nextPreviewStop.stopName}`
                  : activePreviewStop.stopName}
                {activePreviewStop.displayTime && (
                  <span className="tabular-nums" style={{ fontWeight: 500, color: 'var(--text-muted)', marginLeft: '6px', fontSize: '11.5px' }}>
                    {formatTime(activePreviewStop.displayTime)}
                  </span>
                )}
              </div>

              <span
                style={{
                  fontSize: '10.5px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '999px',
                  color: previewCrowdColor,
                  backgroundColor: previewCrowdBg
                }}
              >
                {previewCrowdLabel}
              </span>
            </div>
          </div>
        )}

        {/* Bottom-Right Floating Recenter (◎) & Preview Step Controls */}
        <div
          dir="ltr"
          className="z-[400]"
          style={{
            position: 'absolute',
            bottom: '28px',
            right: '12px',
            zIndex: 400,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: '8px'
          }}
        >
          {/* Circular Recenter Button */}
          <button
            type="button"
            onClick={handleRecenterMap}
            title={t('recenter_map') || 'Recenter map'}
            aria-label={t('recenter_map') || 'Recenter map'}
            className="w-10 h-10 rounded-full shadow-lg z-[400] flex items-center justify-center bg-white text-[#151413] border border-black/10 dark:bg-[#1c1c21] dark:text-[#f4f4f5] dark:border-white/15 active:scale-95 transition-all"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '9999px',
              cursor: 'pointer'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="7" />
              <circle cx="12" cy="12" r="2.5" fill="#2563EB" stroke="#2563EB" />
              <line x1="12" y1="2" x2="12" y2="5" />
              <line x1="12" y1="19" x2="12" y2="22" />
              <line x1="2" y1="12" x2="5" y2="12" />
              <line x1="19" y1="12" x2="22" y2="12" />
            </svg>
          </button>

          {/* Step-by-Step Controls Cluster (< | ▶/⏸ | >) in Preview Mode */}
          {isPreviewActive && stopTimeline.length >= 2 && (
            <div
              className="shadow-lg flex items-center rounded-full bg-white text-[#151413] border border-black/10 dark:bg-[#1c1c21] dark:text-[#f4f4f5] dark:border-white/15"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                borderRadius: '9999px',
                overflow: 'hidden'
              }}
            >
              <button
                type="button"
                disabled={previewIdx <= 0}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setPreviewIdx((prev) => Math.max(0, prev - 1));
                }}
                aria-label="Previous stop"
                className="w-10 h-10 flex items-center justify-center active:scale-95 transition-all disabled:opacity-35"
                style={{ width: '40px', height: '40px', border: 'none', background: 'transparent', color: 'inherit', cursor: previewIdx <= 0 ? 'default' : 'pointer', fontWeight: 700 }}
              >
                &lt;
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause route preview' : 'Auto-play route preview'}
                className="w-10 h-10 flex items-center justify-center active:scale-95 transition-all"
                style={{ width: '40px', height: '40px', border: 'none', borderLeft: '1px solid var(--border-line)', borderRight: '1px solid var(--border-line)', background: 'transparent', color: 'inherit', cursor: 'pointer', fontWeight: 700 }}
              >
                {isAutoPlaying ? '⏸' : '▶'}
              </button>
              <button
                type="button"
                disabled={previewIdx >= stopTimeline.length - 1}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setPreviewIdx((prev) => Math.min(stopTimeline.length - 1, prev + 1));
                }}
                aria-label="Next stop"
                className="w-10 h-10 flex items-center justify-center active:scale-95 transition-all disabled:opacity-35"
                style={{ width: '40px', height: '40px', border: 'none', background: 'transparent', color: 'inherit', cursor: previewIdx >= stopTimeline.length - 1 ? 'default' : 'pointer', fontWeight: 700 }}
              >
                &gt;
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Numbered Stop Sequence Strip (1 -> 2 -> 3 -> 4...) */}
      {stopTimeline.length > 0 && (
        <div
          dir="ltr"
          className="no-scrollbar"
          style={{
            padding: '8px 12px',
            backgroundColor: 'var(--bg-card)',
            borderTop: '1px solid var(--border-line)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            overflowX: 'auto',
            whiteSpace: 'nowrap'
          }}
        >
          {stopTimeline.map((st, idx) => {
            const isBoard = st.action === 'board';
            const isAlight = st.action === 'alight';
            const isTransfer = st.action === 'transfer';
            const isActivePreviewPill = isPreviewActive && previewIdx === idx;
            const badgeBg = isBoard ? '#16A34A' : isAlight ? '#DC2626' : isTransfer ? '#D97706' : 'var(--bg-subtle)';
            const badgeFg = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : 'var(--text-primary)';

            return (
              <React.Fragment key={st.stopNumber}>
                <button
                  ref={(el) => { stopPillRefs.current[st.stopNumber] = el; }}
                  type="button"
                  onClick={() => handleFocusStop(st.stopNumber, idx)}
                  title={`Focus Stop ${st.stopNumber}: ${st.stopName} (${st.platform})`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px 4px 5px',
                    borderRadius: '999px',
                    border: isActivePreviewPill
                      ? '1.5px solid #2563EB'
                      : isTransfer
                        ? '1px solid #D97706'
                        : '1px solid var(--border-line)',
                    backgroundColor: isActivePreviewPill ? 'rgba(37, 99, 235, 0.12)' : 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '11.5px',
                    fontWeight: isActivePreviewPill ? 700 : 600,
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  <span
                    style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      backgroundColor: badgeBg,
                      color: badgeFg,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '10.5px',
                      fontWeight: 800
                    }}
                  >
                    {isTransfer ? '⇄' : st.stopNumber}
                  </span>
                  <span>{st.stopName}</span>
                  {st.displayTime && (
                    <span className="tabular-nums" style={{ fontSize: '10.5px', color: 'var(--text-muted)', fontWeight: 500 }}>
                      {formatTime(st.displayTime)}
                    </span>
                  )}
                </button>
                {idx < stopTimeline.length - 1 && (
                  <span style={{ color: 'var(--text-muted)', fontSize: '12px', flexShrink: 0 }}>&rarr;</span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default CommuterMap;
