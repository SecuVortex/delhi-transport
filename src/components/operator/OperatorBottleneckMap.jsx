import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  createTransitTileLayer,
  normalizeCoord,
  setupMapResizeObserver,
  createLayeredPolyline,
  createNumberedStopMarker,
  CROWDING_COLORS
} from '../../utils/mapConfig.js';
import { fetchRoadGeometry } from '../../utils/mapRouting.js';
import { DTC_CORRIDOR_CATALOG, getCatalogRouteByNumber } from '../../data/delhiTransitCatalog.js';
import { useSettings } from '../../context/SettingsContext.jsx';

/**
 * Embedded Interactive Leaflet Bottleneck & Route Sequence Map for DTC Transit Planners
 * Fixes:
 * 1. Full Dark Mode safe header & legend (no bright white bars or invisible text).
 * 2. Real road-snapped corridor polylines (eliminating straight diagonal sticks).
 * 3. Route Sequence Inspector: choose any bus route (or click a corridor) to see Stop 1 -> 2 -> 3 -> 4...
 *    with exact timings, platform/bay, and crowding status.
 */
export function OperatorBottleneckMap({
  hotspots = [],
  selectedStretch = null,
  onSelectStretch = null,
  isDrawerOpen = false,
  height = '440px'
}) {
  const { formatTime, t } = useSettings();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const layerGroupRef = useRef(null);
  const polylineRefs = useRef({});
  const routeBoundsRef = useRef(null);
  const [inspectedRouteCode, setInspectedRouteCode] = useState('all');

  const inspectedCatalogRoute = inspectedRouteCode !== 'all'
    ? getCatalogRouteByNumber(inspectedRouteCode)
    : null;

  // 1. Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [28.6258, 77.2241],
        zoom: 11,
        minZoom: 9,
        maxZoom: 16,
        zoomControl: true
      });

      createTransitTileLayer(map);

      const layerGroup = L.layerGroup().addTo(map);
      layerGroupRef.current = layerGroup;
      mapInstanceRef.current = map;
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

  // 2. Invalidate map size when drawer toggles
  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    }, 180);

    return () => clearTimeout(timer);
  }, [isDrawerOpen]);

  // 3. Render Polylines (Either Full Ordered Bus Route OR Road-Snapped Bottleneck Corridors)
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = layerGroupRef.current;
    if (!map || !layerGroup) return;

    let isCancelled = false;
    layerGroup.clearLayers();
    polylineRefs.current = {};

    const renderOperatorLayers = async () => {
      // Mode A: Full Ordered Route Inspection (1st -> 2nd -> 3rd -> 4th... stop with timings)
      if (inspectedCatalogRoute) {
        const stopCoords = inspectedCatalogRoute.stops.map((st) => normalizeCoord(null, st.name));
        const { casingPoly, routePoly } = createLayeredPolyline(stopCoords, '#2563EB', 5.5);
        layerGroup.addLayer(casingPoly);
        layerGroup.addLayer(routePoly);

        inspectedCatalogRoute.stops.forEach((st, idx) => {
          const coord = stopCoords[idx];
          const isFirst = idx === 0;
          const isLast = idx === inspectedCatalogRoute.stops.length - 1;
          const sampleTime = formatTime(`08:${String(st.offsetMin % 60).padStart(2, '0')}`);

          const marker = createNumberedStopMarker(coord, {
            number: idx + 1,
            stopName: st.name,
            timeText: `${sampleTime} (+${st.offsetMin} min)`,
            platform: st.platform,
            busRoute: `Bus ${inspectedCatalogRoute.route}`,
            action: isFirst ? 'board' : isLast ? 'alight' : 'ride',
            color: '#2563EB',
            tooltipExtra: st.landmark
          });
          layerGroup.addLayer(marker);
        });

        try {
          const bounds = L.latLngBounds(stopCoords);
          routeBoundsRef.current = bounds;
          map.fitBounds(bounds, { padding: [45, 45], maxZoom: 14 });
        } catch {}

        // Road-snap the full route
        try {
          const roadCoords = await fetchRoadGeometry(stopCoords, 3500);
          if (!isCancelled && roadCoords && roadCoords.length > 1) {
            casingPoly.setLatLngs(roadCoords);
            routePoly.setLatLngs(roadCoords);
            routeBoundsRef.current = L.latLngBounds(roadCoords);
          }
        } catch {}

        return;
      }

      // Mode B: All Bottleneck Corridors (Road-snapped instead of diagonal sticks)
      const allPoints = [];
      const pendingSnaps = [];

      (hotspots || []).slice(0, 20).forEach((h, index) => {
        const stretchId = h.id || `stretch-${index}`;
        const fromName = h.from_stop || h.from_stop_name || h.start_stop_name || h.from || 'Anand Vihar ISBT';
        const toName = h.to_stop || h.to_stop_name || h.end_stop_name || h.to || 'Connaught Place';
        const routeName = h.route || h.route_id || 'DTC Corridor';

        const rawFrom = (Array.isArray(h.coordinates) && h.coordinates.length >= 2) ? h.coordinates[0] : (h.from_coords || h.start_coords);
        const rawTo = (Array.isArray(h.coordinates) && h.coordinates.length >= 2) ? h.coordinates[1] : (h.to_coords || h.end_coords);

        const fromCoord = normalizeCoord(rawFrom, fromName);
        const toCoord = normalizeCoord(rawTo, toName);

        allPoints.push(fromCoord, toCoord);

        const rawRatio = h.load_ratio ?? (h.load_factor ?? ((h.capacity_pct || 50) / 100));
        let loadRatio = typeof rawRatio === 'number' && !isNaN(rawRatio) ? rawRatio : 0.5;
        if (loadRatio > 1.5) loadRatio = loadRatio / 100;
        const peakLoadPct = Math.round(loadRatio * 100);

        const levelStr = String(h.crowding_level || h.crowding || '').toUpperCase();
        let color = CROWDING_COLORS.SEATS_AVAILABLE;
        let statusText = 'Seats Available';
        let weight = 4;

        if (levelStr === 'CROWDED' || levelStr === 'RED' || loadRatio > 0.95) {
          color = CROWDING_COLORS.CROWDED;
          statusText = 'Crowded (>95%)';
          weight = 6;
        } else if (levelStr === 'STANDING_ROOM' || levelStr === 'AMBER' || (loadRatio > 0.60 && loadRatio <= 0.95)) {
          color = CROWDING_COLORS.STANDING_ROOM;
          statusText = 'Standing Room';
          weight = 5;
        }

        let extraBuses = 0;
        if (h.extra_buses_needed_per_hr !== undefined && h.extra_buses_needed_per_hr !== null) {
          extraBuses = Number(h.extra_buses_needed_per_hr);
        } else if (loadRatio > 1.25) {
          extraBuses = Math.min(6, Math.max(3, Math.ceil((loadRatio - 0.8) * 8)));
        } else if (loadRatio > 0.95) {
          extraBuses = Math.min(3, Math.max(2, Math.ceil((loadRatio - 0.7) * 4)));
        } else if (loadRatio > 0.60) {
          extraBuses = 1;
        }

        const extraBusesText = extraBuses > 0
          ? `+${extraBuses} buses/hr needed`
          : 'Adequate capacity (+0/hr)';

        const { casingPoly, routePoly } = createLayeredPolyline([fromCoord, toCoord], color, weight);
        layerGroup.addLayer(casingPoly);

        const popupHtml = `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12.5px; line-height: 1.45; min-width: 225px; padding: 2px;">
            <div style="font-weight: 700; color: #0F172A; font-size: 13px; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-bottom: 6px;">
              1. ${fromName} &rarr; 2. ${toName}
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #64748B;">Bus Route:</span>
              <span style="font-weight: 700; color: #2563EB;">${routeName}</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
              <span style="color: #64748B;">Peak Load:</span>
              <span style="font-weight: 700; color: ${color};">${peakLoadPct}% (${statusText})</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-top: 6px; padding-top: 6px; border-top: 1px dashed #CBD5E1;">
              <span style="color: #64748B;">Dispatch Action:</span>
              <span style="font-weight: 700; color: ${extraBuses > 0 ? '#DC2626' : '#16A34A'};">${extraBusesText}</span>
            </div>
          </div>
        `;

        routePoly.bindPopup(popupHtml);
        routePoly.on('click', () => {
          if (onSelectStretch) onSelectStretch(h);
        });
        layerGroup.addLayer(routePoly);

        const startMarker = L.circleMarker(fromCoord, {
          radius: 5,
          color,
          fillColor: '#FFFFFF',
          fillOpacity: 1,
          weight: 2.5
        }).bindTooltip(`1. ${fromName} (${routeName})`, { permanent: false, direction: 'top' });
        layerGroup.addLayer(startMarker);

        const endMarker = L.circleMarker(toCoord, {
          radius: 4.5,
          color,
          fillColor: color,
          fillOpacity: 0.9,
          weight: 1.5
        }).bindTooltip(`2. ${toName} (${routeName})`, { permanent: false, direction: 'bottom' });
        layerGroup.addLayer(endMarker);

        polylineRefs.current[stretchId] = {
          polyline: routePoly,
          bounds: L.latLngBounds([fromCoord, toCoord]),
          fromName,
          toName,
          routeName
        };

        pendingSnaps.push({ casingPoly, routePoly, fromCoord, toCoord, stretchId });
      });

      if (allPoints.length > 1) {
        try {
          const bounds = L.latLngBounds(allPoints);
          routeBoundsRef.current = bounds;
          map.fitBounds(bounds, { padding: [35, 35], maxZoom: 13 });
        } catch {}
      }

      setTimeout(() => {
        try { if (map) map.invalidateSize(); } catch {}
      }, 120);

      // Road-snap top stretches in small batches so corridors follow real Delhi roads
      for (const item of pendingSnaps.slice(0, 12)) {
        if (isCancelled) break;
        try {
          const roadCoords = await fetchRoadGeometry([item.fromCoord, item.toCoord], 2500);
          if (!isCancelled && roadCoords && roadCoords.length > 1) {
            item.casingPoly.setLatLngs(roadCoords);
            item.routePoly.setLatLngs(roadCoords);
            if (polylineRefs.current[item.stretchId]) {
              polylineRefs.current[item.stretchId].bounds = L.latLngBounds(roadCoords);
            }
          }
        } catch {}
      }
    };

    renderOperatorLayers();

    return () => {
      isCancelled = true;
    };
  }, [hotspots, inspectedRouteCode]);

  // 4. Handle Selected Stretch Click-to-Zoom & Open Popup
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedStretch) return;

    const fromName = selectedStretch.from_stop || selectedStretch.from_stop_name || selectedStretch.start_stop_name || selectedStretch.from;
    const toName = selectedStretch.to_stop || selectedStretch.to_stop_name || selectedStretch.end_stop_name || selectedStretch.to;
    const stretchId = selectedStretch.id;

    let targetRef = stretchId ? polylineRefs.current[stretchId] : null;
    if (!targetRef) {
      targetRef = Object.values(polylineRefs.current).find((item) => {
        return (
          (item.fromName && fromName && item.fromName.toLowerCase().includes(fromName.toLowerCase())) ||
          (item.toName && toName && item.toName.toLowerCase().includes(toName.toLowerCase()))
        );
      });
    }

    if (targetRef && targetRef.bounds) {
      map.fitBounds(targetRef.bounds, { padding: [55, 55], maxZoom: 14 });
      if (targetRef.polyline && targetRef.polyline.openPopup) {
        setTimeout(() => {
          try { targetRef.polyline.openPopup(); } catch {}
        }, 150);
      }
    }
  }, [selectedStretch, hotspots]);

  return (
    <div
      className="operator-bottleneck-map-wrapper"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--card-radius, 12px)',
        border: '1px solid var(--border-line)',
        boxShadow: 'var(--shadow-card)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Theme-Safe Map Header Bar */}
      <div
        style={{
          padding: '12px 18px',
          borderBottom: '1px solid var(--border-line)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          backgroundColor: 'var(--bg-subtle)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </svg>
          <span style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
            {t('operator_map_title') || 'Interactive Delhi Bottleneck & Route Map'}
          </span>
          <span
            style={{
              fontSize: '11px',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-line)',
              padding: '2px 8px',
              borderRadius: '999px',
              fontWeight: 600
            }}
          >
            {inspectedCatalogRoute
              ? `Route ${inspectedCatalogRoute.route} (${inspectedCatalogRoute.stops.length} stops)`
              : `${hotspots.length} Stretches`}
          </span>
        </div>

        {/* Route Sequence Inspector + Legend */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '11.5px', flexWrap: 'wrap' }}>
          <select
            aria-label="Inspect Bus Route Stop Sequence"
            value={inspectedRouteCode}
            onChange={(e) => setInspectedRouteCode(e.target.value)}
            className="form-select"
            style={{
              height: '32px',
              minHeight: '32px',
              fontSize: '12px',
              padding: '0 10px',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-line)',
              borderRadius: '8px'
            }}
          >
            <option value="all">View All Bottleneck Corridors</option>
            {DTC_CORRIDOR_CATALOG.map((r) => (
              <option key={r.route} value={r.route}>
                Inspect Route {r.route} ({r.stops.length} stops in order)
              </option>
            ))}
          </select>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '4px', background: '#16A34A', borderRadius: '2px' }} />
            <span style={{ color: 'var(--text-muted)' }}>{'Seats Available (<=60%)'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '4px', background: '#D97706', borderRadius: '2px' }} />
            <span style={{ color: 'var(--text-muted)' }}>Standing (60-95%)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span style={{ width: '12px', height: '4px', background: '#DC2626', borderRadius: '2px' }} />
            <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{'Crowded (>95%)'}</span>
          </div>
        </div>
      </div>

      {/* Map Canvas with Floating Recenter Button */}
      <div style={{ position: 'relative', width: '100%', height: height || '440px', minHeight: '400px' }}>
        <div
          ref={mapContainerRef}
          dir="ltr"
          style={{
            height: '100%',
            width: '100%',
            position: 'relative',
            backgroundColor: 'var(--bg-subtle)',
            zIndex: 1
          }}
          role="region"
          aria-label="Interactive Delhi Bottleneck Congestion Map"
        />

        {/* Google Maps-Style Bottom-Right Floating Recenter Button */}
        <button
          type="button"
          onClick={() => {
            const map = mapInstanceRef.current;
            if (!map) return;
            if (routeBoundsRef.current) {
              try {
                map.flyToBounds(routeBoundsRef.current, { padding: [45, 45], duration: 0.6, maxZoom: 14 });
                return;
              } catch {}
            }
            map.flyTo([28.6258, 77.2241], 11, { duration: 0.6 });
          }}
          title={t('recenter_map') || 'Recenter map'}
          aria-label={t('recenter_map') || 'Recenter map'}
          className="w-10 h-10 rounded-full shadow-lg z-[400] flex items-center justify-center bg-white text-[#151413] border border-black/10 dark:bg-[#1c1c21] dark:text-[#f4f4f5] dark:border-white/15 active:scale-95 transition-all"
          style={{
            position: 'absolute',
            bottom: '28px',
            right: '12px',
            width: '40px',
            height: '40px',
            borderRadius: '9999px',
            zIndex: 400,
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
      </div>

      {/* Ordered Stop Sequence Strip when inspecting a specific route */}
      {inspectedCatalogRoute && (
        <div
          style={{
            padding: '12px 16px',
            backgroundColor: 'var(--bg-subtle)',
            borderTop: '1px solid var(--border-line)',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Route {inspectedCatalogRoute.route}: {inspectedCatalogRoute.name}
            </span>
            <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
              {inspectedCatalogRoute.frequency} · {inspectedCatalogRoute.operatingHours}
            </span>
          </div>
          <div className="no-scrollbar" style={{ display: 'flex', alignItems: 'center', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }}>
            {inspectedCatalogRoute.stops.map((st, idx) => (
              <React.Fragment key={st.name}>
                <div
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-line)',
                    flexShrink: 0,
                    fontSize: '11.5px'
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                    {idx + 1}. {st.name}
                  </div>
                  <div style={{ fontSize: '10.5px', color: 'var(--text-muted)' }}>
                    {st.offsetMin === 0 ? 'Start (0 min)' : `+${st.offsetMin} min`} · {st.platform}
                  </div>
                </div>
                {idx < inspectedCatalogRoute.stops.length - 1 && (
                  <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>&rarr;</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default OperatorBottleneckMap;
