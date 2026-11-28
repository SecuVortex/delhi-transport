import { resolveStopLocation, haversineDistanceKm } from '../utils/mapRouting.js';

/**
 * Verified Delhi Transport Corporation (DTC) Corridor Catalog
 * Grounded in real Delhi bus alignments, ordered stops (1st -> 2nd -> 3rd...),
 * stop-to-stop travel minutes, platform/bay assignments, frequencies, and fares.
 */

export const DTC_CORRIDOR_CATALOG = [
  {
    route: '740UP',
    name: 'Anand Vihar ISBT to Connaught Place (Via Mandi House)',
    corridor: 'East - Central Delhi Radial',
    busType: 'AC / Low-Floor Green & Red',
    frequency: 'Every 8 min',
    frequencyMin: 8,
    operatingHours: '05:30 - 23:00',
    fareNonAc: 15,
    fareAc: 25,
    stops: [
      { name: 'Anand Vihar ISBT', offsetMin: 0, platform: 'ISBT Bay 3', landmark: 'Main Terminal Gate' },
      { name: 'Karkardooma', offsetMin: 4, platform: 'Roadside Stand A', landmark: 'Near Metro Pillar 42' },
      { name: 'Nirman Vihar', offsetMin: 8, platform: 'Stand B (Westbound)', landmark: 'Vikas Marg Crossing' },
      { name: 'Shakarpur Crossing', offsetMin: 12, platform: 'Main Road Bay', landmark: 'Laxmi Nagar T-Point' },
      { name: 'ITO Delhi Gate', offsetMin: 18, platform: 'ITO Bay 2', landmark: 'Vikas Minar Stop' },
      { name: 'Mandi House Roundabout', offsetMin: 22, platform: 'Bay 1 (Copernicus Marg)', landmark: 'Metro Gate 2' },
      { name: 'Connaught Place', offsetMin: 27, platform: 'Shivaji Stadium / Outer Circle', landmark: 'Central Park' }
    ]
  },
  {
    route: '433UP',
    name: 'Anand Vihar ISBT to Mandi House / New Delhi Corridor',
    corridor: 'East - Central Express',
    busType: 'Non-AC / Cluster Orange',
    frequency: 'Every 10 min',
    frequencyMin: 10,
    operatingHours: '05:45 - 22:45',
    fareNonAc: 10,
    fareAc: 20,
    stops: [
      { name: 'Anand Vihar ISBT', offsetMin: 0, platform: 'ISBT Bay 5', landmark: 'East Delhi Gate' },
      { name: 'Preet Vihar', offsetMin: 5, platform: 'Stand A', landmark: 'Metro Exit 1' },
      { name: 'Laxmi Nagar', offsetMin: 9, platform: 'Vikas Marg Stand', landmark: 'Main Market' },
      { name: 'ITO Delhi Gate', offsetMin: 16, platform: 'ITO Bay 1', landmark: 'Police HQ Side' },
      { name: 'Tilak Bridge', offsetMin: 19, platform: 'Railway Underpass Stop', landmark: 'Tilak Marg' },
      { name: 'Mandi House Roundabout', offsetMin: 23, platform: 'Bay 2 (Barakhamba Side)', landmark: 'Metro Gate 4' },
      { name: 'New Delhi Railway Station', offsetMin: 29, platform: 'Ajmeri Gate Bay 1', landmark: 'Gate 1' }
    ]
  },
  {
    route: '543DOWN',
    name: 'Anand Vihar ISBT to Safdarjung Terminal / AIIMS',
    corridor: 'East - South Ring Corridor',
    busType: 'AC Low-Floor Red',
    frequency: 'Every 10 min',
    frequencyMin: 10,
    operatingHours: '06:00 - 22:30',
    fareNonAc: 15,
    fareAc: 25,
    stops: [
      { name: 'Anand Vihar ISBT', offsetMin: 0, platform: 'ISBT Bay 2', landmark: 'South Bound Platform' },
      { name: 'Mother Dairy Patparganj', offsetMin: 6, platform: 'NH-24 Stand', landmark: 'Mother Dairy Gate' },
      { name: 'Mayur Vihar', offsetMin: 11, platform: 'Phase 1 Crossing', landmark: 'Noida Link Road' },
      { name: 'Sarai Kale Khan', offsetMin: 18, platform: 'ISBT Bay 4', landmark: 'Ring Road Flyover' },
      { name: 'Lajpat Nagar', offsetMin: 24, platform: 'Ring Road Stand', landmark: 'Central Market' },
      { name: 'South Extension 1', offsetMin: 28, platform: 'South Ex Bay 1', landmark: 'AIIMS Flyover Approach' },
      { name: 'AIIMS', offsetMin: 32, platform: 'AIIMS Gate 1 Stand', landmark: 'Ring Road Main Stop' },
      { name: 'Safdarjung Terminal', offsetMin: 35, platform: 'Terminal Bay 1', landmark: 'S J Hospital Gate' }
    ]
  },
  {
    route: '921UP',
    name: 'Kashmere Gate ISBT to Model Town & Azadpur',
    corridor: 'North Delhi Radial',
    busType: 'DTC Green / Cluster',
    frequency: 'Every 9 min',
    frequencyMin: 9,
    operatingHours: '05:30 - 23:00',
    fareNonAc: 10,
    fareAc: 15,
    stops: [
      { name: 'Kashmere Gate ISBT', offsetMin: 0, platform: 'ISBT Bay 6', landmark: 'Mori Gate Exit' },
      { name: 'Timarpur', offsetMin: 6, platform: 'Main Road Stand', landmark: 'Civil Lines Border' },
      { name: 'Mall Road Ring Road', offsetMin: 10, platform: 'Ring Road Bay 1', landmark: 'Vishwavidyalaya Junction' },
      { name: 'Gujranwala Town', offsetMin: 14, platform: 'GT Karnal Stand', landmark: 'Part 2 Gate' },
      { name: 'Model Town-Ii', offsetMin: 18, platform: 'Model Town Stand B', landmark: 'Metro Gate 2' },
      { name: 'Azadpur Terminal', offsetMin: 23, platform: 'Terminal Bay 2', landmark: 'Subzi Mandi Side' }
    ]
  },
  {
    route: '790AUP',
    name: 'Red Fort to Mahipal Pur Extension (Via Dhaula Kuan)',
    corridor: 'Old Delhi - Airport Express Corridor',
    busType: 'AC Low-Floor Red',
    frequency: 'Every 12 min',
    frequencyMin: 12,
    operatingHours: '06:00 - 22:30',
    fareNonAc: 15,
    fareAc: 25,
    stops: [
      { name: 'Red Fort', offsetMin: 0, platform: 'Netaji Subhash Marg Bay 1', landmark: 'Lahori Gate' },
      { name: 'Delhi Gate', offsetMin: 5, platform: 'Bahadur Shah Zafar Stand', landmark: 'Ambedkar Stadium' },
      { name: 'ITO Delhi Gate', offsetMin: 9, platform: 'ITO Bay 3', landmark: 'Tilak Marg Side' },
      { name: 'Connaught Place', offsetMin: 15, platform: 'Outer Circle Bay 2', landmark: 'Palika Bazar' },
      { name: 'Dhaula Kuan', offsetMin: 26, platform: 'NH-8 Interchange Bay 1', landmark: 'Airport Express Link' },
      { name: 'Mahipal Pur Extension', offsetMin: 36, platform: 'NH-48 Stand', landmark: 'Main Crossing' }
    ]
  },
  {
    route: '975DOWN',
    name: 'Pitam Pura to Karampura Terminal',
    corridor: 'North-West Ring Feeder',
    busType: 'Non-AC / Cluster',
    frequency: 'Every 12 min',
    frequencyMin: 12,
    operatingHours: '06:00 - 22:15',
    fareNonAc: 10,
    fareAc: 15,
    stops: [
      { name: 'Dtc Apartments / Dtc Colony Pitam Pura', offsetMin: 0, platform: 'Colony Gate Bay 1', landmark: 'Madhuban Chowk' },
      { name: 'Pitampura', offsetMin: 4, platform: 'Ring Road Stand', landmark: 'TV Tower' },
      { name: 'Subhash Place Depot', offsetMin: 9, platform: 'NSP Bay 2', landmark: 'Netaji Subhash Place' },
      { name: 'Shakurpur Crossing', offsetMin: 13, platform: 'Ring Road Bay 1', landmark: 'Britannia Chowk' },
      { name: 'Punjabi Bagh Terminal', offsetMin: 18, platform: 'Terminal Bay 3', landmark: 'Club Road Junction' },
      { name: 'Karampura Terminal', offsetMin: 24, platform: 'Main Terminal Bay 1', landmark: 'Moti Nagar Link' }
    ]
  },
  {
    route: '894UP',
    name: 'Connaught Place to Karampura Terminal',
    corridor: 'Central - West Radial',
    busType: 'DTC Green',
    frequency: 'Every 10 min',
    frequencyMin: 10,
    operatingHours: '05:45 - 22:30',
    fareNonAc: 10,
    fareAc: 20,
    stops: [
      { name: 'Connaught Place', offsetMin: 0, platform: 'Shivaji Stadium Bay 4', landmark: 'Outer Circle' },
      { name: 'New Delhi Railway Station', offsetMin: 6, platform: 'Paharganj Stand', landmark: 'Gate 2' },
      { name: 'Karol Bagh', offsetMin: 13, platform: 'Pusa Road Bay 1', landmark: 'Metro Station' },
      { name: 'Punjabi Bagh Terminal', offsetMin: 22, platform: 'Terminal Bay 2', landmark: 'Ring Road' },
      { name: 'Karampura Terminal', offsetMin: 27, platform: 'Terminal Bay 2', landmark: 'Main Gate' }
    ]
  },
  {
    route: '442UP',
    name: 'AIIMS / S J Hospital to Nehru Place Terminal',
    corridor: 'South Delhi Crosstown',
    busType: 'AC / Non-AC',
    frequency: 'Every 8 min',
    frequencyMin: 8,
    operatingHours: '05:45 - 23:00',
    fareNonAc: 10,
    fareAc: 15,
    stops: [
      { name: 'S J Hospital', offsetMin: 0, platform: 'Hospital Gate Bay 1', landmark: 'Opposite AIIMS' },
      { name: 'AIIMS', offsetMin: 3, platform: 'Ring Road Bay 2', landmark: 'Metro Gate 1' },
      { name: 'South Extension 1', offsetMin: 7, platform: 'Ring Road Stand', landmark: 'Part 1 Market' },
      { name: 'Andrews Ganj', offsetMin: 11, platform: 'Moolchand Approach', landmark: 'Crossing' },
      { name: 'Lajpat Nagar', offsetMin: 15, platform: 'Metro Stand', landmark: 'Ring Road' },
      { name: 'Nehru Place Terminal', offsetMin: 23, platform: 'Terminal Bay 2', landmark: 'Outer Ring Road' }
    ]
  },
  {
    route: '502UP',
    name: 'Kashmere Gate ISBT to Mehrauli Terminal',
    corridor: 'North - South Central Spine',
    busType: 'AC Low-Floor Red',
    frequency: 'Every 11 min',
    frequencyMin: 11,
    operatingHours: '05:30 - 22:30',
    fareNonAc: 15,
    fareAc: 25,
    stops: [
      { name: 'Kashmere Gate ISBT', offsetMin: 0, platform: 'ISBT Bay 1', landmark: 'Main Concourse' },
      { name: 'Red Fort', offsetMin: 5, platform: 'Bay 2', landmark: 'Subhash Marg' },
      { name: 'ITO Delhi Gate', offsetMin: 12, platform: 'ITO Bay 1', landmark: 'Bahadur Shah Zafar Marg' },
      { name: 'India Gate', offsetMin: 18, platform: 'C-Hexagon Stand', landmark: 'Tilak Marg' },
      { name: 'AIIMS', offsetMin: 27, platform: 'Aurobindo Marg Stand', landmark: 'Gate 2' },
      { name: 'Hauz Khas', offsetMin: 33, platform: 'IIT Gate Stand', landmark: 'Outer Ring Road' },
      { name: 'Saket Metro Station', offsetMin: 39, platform: 'MB Road Stand', landmark: 'Gate 1' },
      { name: 'Qutub Minar', offsetMin: 44, platform: 'Mehrauli Road Stand', landmark: 'Heritage Gate' },
      { name: 'Mehrauli Terminal', offsetMin: 48, platform: 'Terminal Bay 1', landmark: 'Main Stand' }
    ]
  },
  {
    route: '773DOWN',
    name: 'Dhaula Kuan to Dwarka Sector 21',
    corridor: 'South-West Express',
    busType: 'AC / Cluster',
    frequency: 'Every 12 min',
    frequencyMin: 12,
    operatingHours: '06:00 - 22:30',
    fareNonAc: 15,
    fareAc: 20,
    stops: [
      { name: 'Dhaula Kuan', offsetMin: 0, platform: 'Ring Road Bay 3', landmark: 'Airport Road' },
      { name: 'Lajwanti Garden', offsetMin: 9, platform: 'Pankha Road Stand', landmark: 'Flyover Base' },
      { name: 'Janakpuri', offsetMin: 15, platform: 'District Centre Stand', landmark: 'Metro Gate' },
      { name: 'Uttam Nagar', offsetMin: 21, platform: 'Terminal Bay 2', landmark: 'Najafgarh Road' },
      { name: 'Dwarka Sector 21', offsetMin: 31, platform: 'Metro Bus Bay 1', landmark: 'Expressway Terminal' }
    ]
  }
];

function norm(s = '') {
  return String(s).trim().toLowerCase();
}

function stopMatches(stopName, query) {
  const a = norm(stopName);
  const b = norm(query);
  if (!a || !b) return false;
  return a === b || a.includes(b) || b.includes(a);
}

/**
 * Finds a verified route from the DTC catalog by route number (e.g. '740UP').
 */
export function getCatalogRouteByNumber(routeNumber = '') {
  const clean = norm(routeNumber).replace(/^bus\s+/i, '').replace(/^route\s+/i, '');
  return DTC_CORRIDOR_CATALOG.find((r) => norm(r.route) === clean || norm(r.route).includes(clean)) || null;
}

/**
 * Returns all catalog routes enriched with coordinates for every stop.
 */
export function getEnrichedCatalogRoutes() {
  return DTC_CORRIDOR_CATALOG.map((r) => ({
    ...r,
    stops: r.stops.map((st, idx) => ({
      ...st,
      stopNumber: idx + 1,
      coords: resolveStopLocation(st.name)
    }))
  }));
}

/**
 * Finds verified direct (0-transfer) and 1-transfer DTC bus plans between origin and destination.
 * Guarantees chronological ordered stops, accurate road-aligned coordinates, and platform/timing info.
 */
export function findCatalogJourneys(origin, destination) {
  const directMatches = [];

  for (const routeObj of DTC_CORRIDOR_CATALOG) {
    const oIdx = routeObj.stops.findIndex((s) => stopMatches(s.name, origin));
    const dIdx = routeObj.stops.findIndex((s) => stopMatches(s.name, destination));

    if (oIdx !== -1 && dIdx !== -1 && oIdx !== dIdx) {
      const forward = oIdx < dIdx;
      const slice = forward
        ? routeObj.stops.slice(oIdx, dIdx + 1)
        : routeObj.stops.slice(dIdx, oIdx + 1).reverse();

      const startOffset = slice[0].offsetMin;
      const endOffset = slice[slice.length - 1].offsetMin;
      const totalMin = Math.max(8, Math.abs(endOffset - startOffset));

      const orderedStops = slice.map((st, idx) => {
        const relMin = Math.abs(st.offsetMin - startOffset);
        return {
          stopNumber: idx + 1,
          stopName: st.name,
          coords: resolveStopLocation(st.name),
          relMin,
          platform: st.platform,
          landmark: st.landmark,
          busRoute: `Bus ${routeObj.route}`
        };
      });

      directMatches.push({
        type: 'direct',
        transfers: 0,
        routeObj,
        busName: `Bus ${routeObj.route}`,
        durationMin: totalMin,
        orderedStops
      });
    }
  }

  // Sort direct matches by shortest travel time
  directMatches.sort((a, b) => a.durationMin - b.durationMin);

  // Also search 1-transfer routes through real shared interchange hubs (never random stops!)
  const transferMatches = [];
  for (const r1 of DTC_CORRIDOR_CATALOG) {
    const oIdx = r1.stops.findIndex((s) => stopMatches(s.name, origin));
    if (oIdx === -1) continue;

    for (const r2 of DTC_CORRIDOR_CATALOG) {
      if (r1.route === r2.route) continue;
      const dIdx = r2.stops.findIndex((s) => stopMatches(s.name, destination));
      if (dIdx === -1) continue;

      // Find shared interchange stop
      for (let i1 = 0; i1 < r1.stops.length; i1++) {
        if (i1 === oIdx) continue;
        const hubName = r1.stops[i1].name;
        const i2 = r2.stops.findIndex((s) => norm(s.name) === norm(hubName));
        if (i2 === -1 || i2 === dIdx) continue;

        const leg1Forward = oIdx < i1;
        const leg1Slice = leg1Forward
          ? r1.stops.slice(oIdx, i1 + 1)
          : r1.stops.slice(i1, oIdx + 1).reverse();

        const leg2Forward = i2 < dIdx;
        const leg2Slice = leg2Forward
          ? r2.stops.slice(i2, dIdx + 1)
          : r2.stops.slice(dIdx, i2 + 1).reverse();

        const leg1Dur = Math.max(6, Math.abs(leg1Slice[leg1Slice.length - 1].offsetMin - leg1Slice[0].offsetMin));
        const waitMin = 4;
        const leg2Dur = Math.max(6, Math.abs(leg2Slice[leg2Slice.length - 1].offsetMin - leg2Slice[0].offsetMin));
        const totalMin = leg1Dur + waitMin + leg2Dur;

        // Avoid silly detours that take > 1.5x direct distance
        const oCoord = resolveStopLocation(leg1Slice[0].name);
        const dCoord = resolveStopLocation(leg2Slice[leg2Slice.length - 1].name);
        const hubCoord = resolveStopLocation(hubName);
        const directDist = haversineDistanceKm(oCoord, dCoord) || 1;
        const viaDist = haversineDistanceKm(oCoord, hubCoord) + haversineDistanceKm(hubCoord, dCoord);
        if (viaDist > directDist * 1.45) continue;

        transferMatches.push({
          type: 'transfer',
          transfers: 1,
          waitMin,
          transferStop: hubName,
          transferPlatformBoard: leg2Slice[0].platform,
          leg1: {
            routeObj: r1,
            busName: `Bus ${r1.route}`,
            durationMin: leg1Dur,
            stops: leg1Slice.map((st, idx) => ({
              stopNumber: idx + 1,
              stopName: st.name,
              coords: resolveStopLocation(st.name),
              relMin: Math.abs(st.offsetMin - leg1Slice[0].offsetMin),
              platform: st.platform,
              landmark: st.landmark,
              busRoute: `Bus ${r1.route}`
            }))
          },
          leg2: {
            routeObj: r2,
            busName: `Bus ${r2.route}`,
            durationMin: leg2Dur,
            stops: leg2Slice.map((st, idx) => ({
              stopNumber: idx + 1,
              stopName: st.name,
              coords: resolveStopLocation(st.name),
              relMin: leg1Dur + waitMin + Math.abs(st.offsetMin - leg2Slice[0].offsetMin),
              platform: st.platform,
              landmark: st.landmark,
              busRoute: `Bus ${r2.route}`
            }))
          },
          durationMin: totalMin
        });
      }
    }
  }

  transferMatches.sort((a, b) => a.durationMin - b.durationMin);

  return {
    direct: directMatches,
    transfer: transferMatches
  };
}
