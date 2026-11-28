/**
 * Delhi Transit Stop Coordinates Directory
 * Provides accurate geographic grounding for DTC bus stops, ISBTs, and terminals.
 * Prevents unknown stop names from scattering to random coordinates across the city.
 */

export const DELHI_STOP_COORDINATES = {
  // Eastern Radial & Anand Vihar -> Central Delhi Corridor (740UP / 543DOWN / 433UP)
  'anand vihar': [28.6488, 77.3152],
  'anand vihar isbt': [28.6488, 77.3152],
  'isbt anand vihar': [28.6488, 77.3152],
  'kaushambi': [28.6454, 77.3243],
  'gazipur': [28.6266, 77.3220],
  'karkardooma': [28.6485, 77.3045],
  'karkardooma court': [28.6490, 77.3025],
  'mother dairy': [28.6285, 77.2995],
  'mother dairy patparganj': [28.6285, 77.2995],
  'patparganj': [28.6250, 77.2970],
  'preet vihar': [28.6416, 77.2953],
  'nirman vihar': [28.6366, 77.2869],
  'nirman vihar metro station': [28.6366, 77.2869],
  'laxmi nagar': [28.6304, 77.2772],
  'shakarpur': [28.6295, 77.2750],
  'shakarpur crossing': [28.6295, 77.2750],
  'government model school': [28.6288, 77.2692],
  'ito': [28.6289, 77.2415],
  'ito delhi gate': [28.6289, 77.2415],
  'tilak bridge': [28.6269, 77.2392],
  'pragati maidan': [28.6236, 77.2425],
  'mandi house': [28.6258, 77.2342],
  'mandi house roundabout': [28.6258, 77.2342],
  'barakhamba': [28.6298, 77.2241],
  'barakhamba road': [28.6298, 77.2241],
  'india gate': [28.6129, 77.2295],
  'janpath': [28.6253, 77.2194],
  'connaught place': [28.6315, 77.2167],
  'super bazar': [28.6327, 77.2220],
  'shivaji stadium': [28.6287, 77.2124],
  'central secretariat': [28.6152, 77.2116],

  // Northern Radial & Kashmere Gate / Old Delhi Corridor (921UP / 100UP / 181UP / 790AUP)
  'kashmere gate': [28.6675, 77.2282],
  'isbt kashmere gate': [28.6675, 77.2282],
  'kashmere gate isbt': [28.6675, 77.2282],
  'isbt kashmere gate terminal': [28.6675, 77.2282],
  'red fort': [28.6562, 77.2410],
  'chandni chowk': [28.6560, 77.2309],
  'old delhi railway station': [28.6619, 77.2280],
  'daryaganj': [28.6455, 77.2410],
  'delhi gate': [28.6406, 77.2403],
  'kamla market': [28.6426, 77.2275],
  'new delhi railway station': [28.6429, 77.2215],
  'new delhi railway station gate 1': [28.6429, 77.2215],
  'mall road': [28.6986, 77.2130],
  'mall road ring road': [28.6986, 77.2130],
  'vishwavidyalaya': [28.6949, 77.2148],
  'timarpur': [28.7031, 77.2236],
  'chauhan patti': [28.7450, 77.2620],
  'chauhan patti (terminal)': [28.7450, 77.2620],
  'bara hindu rao': [28.6630, 77.2050],
  'gujranwala town': [28.7010, 77.1935],
  'model town': [28.7034, 77.1936],
  'model town metro station': [28.7026, 77.1938],
  'model town-ii': [28.7076, 77.1904],
  'model town iii': [28.7115, 77.1872],
  'azadpur': [28.7076, 77.1805],
  'azadpur terminal': [28.7076, 77.1805],
  'jahangir puri': [28.7259, 77.1636],
  'jahangirpuri': [28.7259, 77.1636],
  'shalimar bagh': [28.7120, 77.1650],
  'shalimar bagh crossing': [28.7120, 77.1650],
  'kali mata mandir': [28.7180, 77.1710],
  'subhash place': [28.6922, 77.1494],
  'subhash place depot': [28.6922, 77.1494],
  'wazirpur': [28.6980, 77.1620],
  'shakurpur crossing': [28.6852, 77.1482],
  'pitampura': [28.6990, 77.1380],
  'pitam pura': [28.6990, 77.1380],
  'dtc apartments / dtc colony pitam pura': [28.6975, 77.1355],
  'kanjhawala village': [28.7408, 77.0186],
  'kanjhawala village (t)': [28.7408, 77.0186],

  // North-East / Trans-Yamuna
  'nand nagri': [28.6920, 77.3080],
  'nand nagri depot': [28.6920, 77.3080],
  'bank colony': [28.6960, 77.3140],
  'yamuna vihar': [28.6980, 77.2750],
  'c4 yamuna vihar terminal': [28.6980, 77.2750],
  'loni road': [28.7060, 77.2890],
  'dr. b.r. ambedkar collage': [28.7060, 77.2890],
  'shahdara': [28.6730, 77.2880],
  'dilshad garden': [28.6759, 77.3210],
  'mayur vihar': [28.6080, 77.2950],

  // South & South-West Corridors
  'aiims': [28.5672, 77.2100],
  'safdarjung terminal': [28.5692, 77.2067],
  's j hospital': [28.5688, 77.2063],
  'south extension': [28.5694, 77.2229],
  'south extension 1': [28.5694, 77.2229],
  'andrews ganj': [28.5660, 77.2290],
  'lajpat nagar': [28.5677, 77.2433],
  'maharani bagh': [28.5734, 77.2625],
  'sarai kale khan': [28.5892, 77.2564],
  'nizamuddin': [28.5880, 77.2530],
  'satya niketan': [28.5888, 77.1674],
  'sarojini nagar': [28.5772, 77.1965],
  'sarojini nagar market': [28.5772, 77.1965],
  'm block sarojini nagar': [28.5750, 77.1995],
  'r k puram': [28.5650, 77.1750],
  'r k puram sec-1': [28.5650, 77.1750],
  'nehru place': [28.5494, 77.2528],
  'nehru place terminal': [28.5494, 77.2528],
  'chirag delhi': [28.5420, 77.2270],
  'pushpa bhawan': [28.5350, 77.2280],
  'hauz khas': [28.5494, 77.2001],
  'saket': [28.5245, 77.2066],
  'saket metro station': [28.5208, 77.2013],
  'okhla': [28.5300, 77.2700],
  'badarpur': [28.4930, 77.3026],
  'mehrauli': [28.5200, 77.1800],
  'mehrauli terminal': [28.5205, 77.1795],
  'qutub minar': [28.5245, 77.1855],
  'masood pur': [28.5380, 77.1510],
  'masood pur dairy': [28.5380, 77.1510],
  'chhattarpur': [28.5020, 77.1860],
  'chhattarpur more': [28.5020, 77.1860],
  'mahipal pur': [28.5446, 77.1292],
  'mahipal pur extension': [28.5415, 77.1260],
  'nanakpura': [28.5830, 77.1680],
  'nanakpura gurudwara': [28.5830, 77.1680],
  'dhaula kuan': [28.5917, 77.1616],

  // West & North-West Corridors
  'karol bagh': [28.6514, 77.1907],
  'karampura': [28.6624, 77.1486],
  'karampura terminal': [28.6624, 77.1486],
  'punjabi bagh': [28.6687, 77.1318],
  'punjabi bagh terminal': [28.6687, 77.1318],
  'tilak nagar': [28.6366, 77.0963],
  'tilak nagar terminal': [28.6366, 77.0963],
  'dholi piao': [28.6320, 77.0850],
  'lajwanti garden': [28.6180, 77.1150],
  'janakpuri': [28.6210, 77.0870],
  'uttam nagar': [28.6210, 77.0580],
  'dwarka': [28.5920, 77.0460],
  'dwarka sector 21': [28.5522, 77.0583],
  'dwarkasec-9/10': [28.5820, 77.0620],
  'dwarkasec-9/10 x-ing': [28.5820, 77.0620],
  'dwarka sec-22/23': [28.5630, 77.0420],
  'dwarka sec-22/23 crossing': [28.5630, 77.0420],
  'rohini': [28.7180, 77.0650],
  'rohini sector 21': [28.7180, 77.0650],
  'kapashera': [28.5250, 77.0850]
};

export const DELHI_BOUNDS = {
  minLat: 28.40,
  maxLat: 28.90,
  minLng: 76.80,
  maxLng: 77.40
};

/**
 * Clamps coordinates strictly within Delhi transit operating boundaries.
 */
export function clampToDelhiBounds(lat, lng) {
  const safeLat = typeof lat === 'number' && !isNaN(lat) ? lat : 28.6250;
  const safeLng = typeof lng === 'number' && !isNaN(lng) ? lng : 77.2150;
  return [
    Math.max(DELHI_BOUNDS.minLat, Math.min(DELHI_BOUNDS.maxLat, safeLat)),
    Math.max(DELHI_BOUNDS.minLng, Math.min(DELHI_BOUNDS.maxLng, safeLng))
  ];
}

/**
 * Safely resolves coordinates [lat, lng] for any Delhi stop.
 * Uses exact match first, then longest substring match, and falls back cleanly
 * near Central Delhi (instead of scattering randomly across all 25km of Delhi).
 */
export function getStopCoordinates(stopName, defaultLat = 28.6258, defaultLng = 77.2241) {
  if (!stopName || typeof stopName !== 'string') {
    return clampToDelhiBounds(defaultLat, defaultLng);
  }

  const normalized = stopName.trim().toLowerCase();

  // 1. Exact key match
  if (DELHI_STOP_COORDINATES[normalized]) {
    return clampToDelhiBounds(...DELHI_STOP_COORDINATES[normalized]);
  }

  // 2. Longest matching known stop substring (avoids short false matches)
  let bestKey = null;
  let bestLen = 0;
  for (const key of Object.keys(DELHI_STOP_COORDINATES)) {
    if ((normalized.includes(key) || key.includes(normalized)) && key.length > bestLen) {
      bestKey = key;
      bestLen = key.length;
    }
  }

  if (bestKey) {
    return clampToDelhiBounds(...DELHI_STOP_COORDINATES[bestKey]);
  }

  // 3. Safe tight fallback (never jumps across Old Delhi or outer border randomly)
  return clampToDelhiBounds(defaultLat, defaultLng);
}
