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
  const stretchLayersRef = useRef({});
  const stopMarkersRef = useRef({});
  const [isMapReady, setIsMapReady] = useState(false);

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
      layerGroupRef.current = layerGroup;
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
          map.fitBounds(L.latLngBounds(allRoutePoints), { padding: [55, 65], maxZoom: 15 });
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
            map.fitBounds(L.latLngBounds(updatedPoints), { padding: [55, 65], maxZoom: 15 });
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

  const handleFocusStop = (stopNumber) => {
    const map = mapInstanceRef.current;
    const entry = stopMarkersRef.current[stopNumber];
    if (!map || !entry) return;
    map.setView(entry.coord, 15, { animate: true });
    setTimeout(() => {
      try { entry.marker.openPopup(); } catch {}
    }, 180);
  };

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
      {/* Top Plain-Language Map Legend Bar */}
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
        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
          {t('tap_stop_number') || 'Tap any numbered stop (1, 2, 3...) for timing & stand'}
        </span>
      </div>

      {/* Leaflet Canvas */}
      <div
        ref={mapContainerRef}
        dir="ltr"
        style={{
          flex: 1,
          width: '100%',
          minHeight: '340px',
          position: 'relative',
          backgroundColor: 'var(--bg-subtle)'
        }}
        role="region"
        aria-label="Delhi Bus Route Stop-by-Stop Map"
      />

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
            const badgeBg = isBoard ? '#16A34A' : isAlight ? '#DC2626' : isTransfer ? '#D97706' : 'var(--bg-subtle)';
            const badgeFg = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : 'var(--text-primary)';

            return (
              <React.Fragment key={st.stopNumber}>
                <button
                  type="button"
                  onClick={() => handleFocusStop(st.stopNumber)}
                  title={`Focus Stop ${st.stopNumber}: ${st.stopName} (${st.platform})`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '4px 10px 4px 5px',
                    borderRadius: '999px',
                    border: isTransfer ? '1px solid #D97706' : '1px solid var(--border-line)',
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    fontSize: '11.5px',
                    fontWeight: 600,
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
