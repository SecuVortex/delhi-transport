import L from 'leaflet';
import {
  DELHI_BOUNDS,
  clampToDelhiBounds,
  getStopCoordinates
} from '../components/operator/delhiCoordinates.js';

// Keyless Basemap Tile URLs & Attributions (100% Free, Zero API Keys, Zero Watermarks)
export const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

export const ESRI_STREET_TILE_URL =
  'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
export const ESRI_ATTRIBUTION =
  'Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012';

// Crowding & Leg Brand Colors
export const CROWDING_COLORS = {
  SEATS_AVAILABLE: '#16A34A', // Green
  STANDING_ROOM: '#D97706',   // Amber
  CROWDED: '#DC2626'          // Red
};

export const LEG_COLORS = [
  '#16A34A', // Leg 1: Clear Emerald Green
  '#2563EB', // Leg 2 (after bus switch): Distinct Royal Blue
  '#7C3AED'  // Leg 3: Violet
];

/**
 * Creates a clean, keyless Leaflet tile layer using OpenStreetMap as primary
 * with an interactive basemap toggle to Esri World Street Map and zero watermarks.
 */
export function createTransitTileLayer(map = null, options = {}) {
  const osmLayer = L.tileLayer(OSM_TILE_URL, {
    attribution: OSM_ATTRIBUTION,
    maxZoom: 19
  });

  const esriLayer = L.tileLayer(ESRI_STREET_TILE_URL, {
    attribution: ESRI_ATTRIBUTION,
    maxZoom: 19
  });

  let hasFallenBack = false;
  osmLayer.on('tileerror', () => {
    if (!hasFallenBack) {
      hasFallenBack = true;
      console.warn('OpenStreetMap tile error, switching to Esri World Street Map.');
      osmLayer.setUrl(ESRI_STREET_TILE_URL);
    }
  });

  if (map) {
    osmLayer.addTo(map);

    if (options.addLayerControl !== false && !map._transitLayerControl) {
      try {
        map._transitLayerControl = L.control.layers(
          {
            'OpenStreetMap': osmLayer,
            'Esri Street': esriLayer
          },
          null,
          { position: 'topright' }
        ).addTo(map);
      } catch {
        // Safe guard against duplicate control attachment
      }
    }
  }

  return osmLayer;
}

/**
 * Normalizes any coordinate input into a strictly validated [lat, lng] array inside Delhi.
 */
export function normalizeCoord(coord, fallbackStopName = null) {
  let lat = null;
  let lng = null;

  if (Array.isArray(coord) && coord.length >= 2) {
    const p1 = Number(coord[0]);
    const p2 = Number(coord[1]);
    if (Number.isFinite(p1) && Number.isFinite(p2) && !(p1 === 0 && p2 === 0)) {
      lat = p1;
      lng = p2;
    }
  } else if (coord && typeof coord === 'object') {
    if (coord.lat !== undefined && (coord.lng !== undefined || coord.lon !== undefined)) {
      const p1 = Number(coord.lat);
      const p2 = Number(coord.lng !== undefined ? coord.lng : coord.lon);
      if (Number.isFinite(p1) && Number.isFinite(p2) && !(p1 === 0 && p2 === 0)) {
        lat = p1;
        lng = p2;
      }
    } else if (coord.latitude !== undefined && coord.longitude !== undefined) {
      const p1 = Number(coord.latitude);
      const p2 = Number(coord.longitude);
      if (Number.isFinite(p1) && Number.isFinite(p2) && !(p1 === 0 && p2 === 0)) {
        lat = p1;
        lng = p2;
      }
    }
  }

  if (lat !== null && lng !== null) {
    if (lat > 60 && lng < 40) {
      const temp = lat;
      lat = lng;
      lng = temp;
    }
    return clampToDelhiBounds(lat, lng);
  }

  if (fallbackStopName && typeof fallbackStopName === 'string') {
    return getStopCoordinates(fallbackStopName);
  }

  return [28.6258, 77.2241];
}

export function isValidCoord(coord) {
  if (!coord) return false;
  if (Array.isArray(coord) && coord.length >= 2) {
    return Number.isFinite(Number(coord[0])) && Number.isFinite(Number(coord[1])) && !(Number(coord[0]) === 0 && Number(coord[1]) === 0);
  }
  if (typeof coord === 'object') {
    const lat = coord.lat ?? coord.latitude;
    const lng = coord.lng ?? coord.lon ?? coord.longitude;
    return Number.isFinite(Number(lat)) && Number.isFinite(Number(lng)) && !(Number(lat) === 0 && Number(lng) === 0);
  }
  return false;
}

/**
 * Creates high-contrast station pin marker (e.g. "1" Start or "B" End).
 */
export function createStationPinMarker(latLng, label, color, popupContent) {
  const safeCoord = normalizeCoord(latLng);
  const icon = L.divIcon({
    className: 'custom-station-pin',
    html: `
      <div style="
        background-color: ${color};
        color: #FFFFFF;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 13px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        border: 2.5px solid #FFFFFF;
      ">
        ${label}
      </div>
    `,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14]
  });

  const marker = L.marker(safeCoord, { icon, zIndexOffset: 1000 });
  if (popupContent) {
    marker.bindPopup(popupContent);
  }
  return marker;
}

/**
 * Creates a clear numbered stop badge (1, 2, 3, 4...) or transfer interchange badge ("⇄")
 * so first-time & elderly riders immediately know stop order, timing, and platform.
 */
export function createNumberedStopMarker(latLng, {
  number = 1,
  stopName = 'Bus Stop',
  timeText = '',
  platform = '',
  busRoute = '',
  action = 'ride', // 'board' | 'ride' | 'transfer' | 'alight'
  color = '#16A34A',
  tooltipExtra = ''
} = {}) {
  const safeCoord = normalizeCoord(latLng, stopName);
  const isBoard = action === 'board';
  const isAlight = action === 'alight';
  const isTransfer = action === 'transfer';

  const bg = isBoard ? '#16A34A' : isAlight ? '#DC2626' : isTransfer ? '#D97706' : '#FFFFFF';
  const fg = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : '#111827';
  const borderCol = (isBoard || isAlight || isTransfer) ? '#FFFFFF' : color;
  const size = (isBoard || isAlight || isTransfer) ? 28 : 22;
  const badgeLabel = isTransfer ? '⇄' : String(number);

  const actionTitle = isBoard
    ? 'START HERE (Board Bus)'
    : isAlight
      ? 'FINAL STOP (Get Off Here)'
      : isTransfer
        ? 'SWITCH BUS HERE'
        : `STOP #${number}`;

  const icon = L.divIcon({
    className: 'custom-numbered-stop-pin',
    html: `
      <div style="
        background-color: ${bg};
        color: ${fg};
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: ${isTransfer ? '14px' : (size > 24 ? '13px' : '11px')};
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        box-shadow: 0 2px 6px rgba(0,0,0,0.35);
        border: 2.5px solid ${borderCol};
      ">
        ${badgeLabel}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -14]
  });

  const marker = L.marker(safeCoord, {
    icon,
    zIndexOffset: isBoard || isAlight || isTransfer ? 1100 : 800
  });

  const tooltipHtml = `
    <div style="font-size: 11.5px; font-weight: 600; font-family: sans-serif; line-height: 1.35;">
      <div style="color: ${isTransfer ? '#D97706' : isAlight ? '#DC2626' : '#16A34A'}; font-size: 10px; font-weight: 800;">
        ${actionTitle}${timeText ? ` · ${timeText}` : ''}
      </div>
      <div>${number}. ${stopName}</div>
      ${tooltipExtra ? `<div style="font-size: 10px; color: #64748B;">${tooltipExtra}</div>` : ''}
    </div>
  `;

  marker.bindTooltip(tooltipHtml, {
    permanent: isTransfer,
    direction: 'top',
    offset: [0, -10]
  });

  const popupHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12.5px; line-height: 1.45; min-width: 205px;">
      <div style="font-size: 10px; font-weight: 800; letter-spacing: 0.05em; color: ${isTransfer ? '#D97706' : isAlight ? '#DC2626' : '#16A34A'}; margin-bottom: 2px;">
        ${actionTitle}
      </div>
      <div style="font-weight: 700; font-size: 13.5px; color: #0F172A; margin-bottom: 6px;">
        Stop ${number}: ${stopName}
      </div>
      ${busRoute ? `<div style="margin-bottom: 3px;"><strong>Bus:</strong> ${busRoute}</div>` : ''}
      ${timeText ? `<div style="margin-bottom: 3px;"><strong>Time:</strong> ${timeText}</div>` : ''}
      ${platform ? `<div style="margin-bottom: 3px;"><strong>Stand / Platform:</strong> ${platform}</div>` : ''}
      ${tooltipExtra ? `<div style="margin-top: 4px; padding-top: 4px; border-top: 1px dashed #CBD5E1; color: #475569; font-size: 11.5px;">${tooltipExtra}</div>` : ''}
    </div>
  `;

  marker.bindPopup(popupHtml);
  return marker;
}

/**
 * Legacy helper kept for compatibility
 */
export function createMiddleStopMarker(latLng, stopName, statusLabel, strokeColor) {
  return createNumberedStopMarker(latLng, {
    number: '•',
    stopName,
    tooltipExtra: statusLabel,
    color: strokeColor
  });
}

/**
 * Creates a pair of casing + colored polylines for crisp map rendering.
 */
export function createLayeredPolyline(coords, strokeColor, weight = 5, dashArray = null) {
  const safeCoords = coords.map((c) => normalizeCoord(c));

  const casingPoly = L.polyline(safeCoords, {
    color: '#FFFFFF',
    weight: weight + 3,
    opacity: 0.95,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: dashArray || undefined
  });

  const routePoly = L.polyline(safeCoords, {
    color: strokeColor,
    weight,
    opacity: 1.0,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: dashArray || undefined
  });

  return { casingPoly, routePoly };
}

export function setupMapResizeObserver(map, container) {
  if (!map || !container) return () => {};

  const t1 = setTimeout(() => {
    try { map.invalidateSize(); } catch {}
  }, 100);
  const t2 = setTimeout(() => {
    try { map.invalidateSize(); } catch {}
  }, 300);

  let resizeObserver = null;
  if (typeof window !== 'undefined' && 'ResizeObserver' in window) {
    resizeObserver = new ResizeObserver(() => {
      try { map.invalidateSize(); } catch {}
    });
    resizeObserver.observe(container);
  }

  const handleWindowResize = () => {
    try { map.invalidateSize(); } catch {}
  };
  window.addEventListener('resize', handleWindowResize);

  return () => {
    clearTimeout(t1);
    clearTimeout(t2);
    if (resizeObserver) resizeObserver.disconnect();
    window.removeEventListener('resize', handleWindowResize);
  };
}
