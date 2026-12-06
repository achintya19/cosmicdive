// Deterministic orbital mechanics & lunar ephemeris utilities (Meeus synodic & anomalistic cycles)

const SYNODIC_MONTH = 29.53058867;
const ANOMALISTIC_MONTH = 27.55455;
// Reference Known New Moon: 2000-01-06 18:14:00 UTC
const NEW_MOON_EPOCH_MS = Date.UTC(2000, 0, 6, 18, 14, 0);
// Reference Perigee: 2000-01-19 04:00:00 UTC
const PERIGEE_EPOCH_MS = Date.UTC(2000, 0, 19, 4, 0, 0);

export interface LunarPhaseInfo {
  date: Date;
  phaseFraction: number; // 0 = New Moon, 0.5 = Full Moon, 1 = Next New Moon
  illuminationPercent: number;
  ageDays: number;
  phaseName: string;
  distanceKm: number;
  nextFullMoon: Date;
  nextNewMoon: Date;
  waxing: boolean;
}

export function getLunarPhaseInfo(date: Date): LunarPhaseInfo {
  const daysSinceNew = (date.getTime() - NEW_MOON_EPOCH_MS) / 86400000;
  const cycles = daysSinceNew / SYNODIC_MONTH;
  const phaseFraction = ((cycles % 1) + 1) % 1;
  const ageDays = phaseFraction * SYNODIC_MONTH;

  // Illumination fraction: (1 - cos(2*pi*phase)) / 2
  const illuminationPercent = ((1 - Math.cos(phaseFraction * Math.PI * 2)) / 2) * 100;

  // Distance oscillation between ~362,600 km (perigee) and ~405,400 km (apogee)
  const daysSincePerigee = (date.getTime() - PERIGEE_EPOCH_MS) / 86400000;
  const anomAngle = (((daysSincePerigee / ANOMALISTIC_MONTH) % 1) + 1) % 1;
  const distanceKm = Math.round(384400 - 21400 * Math.cos(anomAngle * Math.PI * 2));

  let phaseName = 'New Moon';
  if (phaseFraction < 0.03 || phaseFraction >= 0.97) phaseName = 'New Moon';
  else if (phaseFraction < 0.22) phaseName = 'Waxing Crescent';
  else if (phaseFraction < 0.28) phaseName = 'First Quarter';
  else if (phaseFraction < 0.47) phaseName = 'Waxing Gibbous';
  else if (phaseFraction < 0.53) phaseName = 'Full Moon';
  else if (phaseFraction < 0.72) phaseName = 'Waning Gibbous';
  else if (phaseFraction < 0.78) phaseName = 'Last Quarter';
  else phaseName = 'Waning Crescent';

  const daysToFull = ((0.5 - phaseFraction + 1) % 1) * SYNODIC_MONTH;
  const daysToNew = ((1 - phaseFraction) % 1) * SYNODIC_MONTH;

  const nextFullMoon = new Date(
    date.getTime() + (daysToFull < 0.05 ? SYNODIC_MONTH : daysToFull) * 86400000
  );
  const nextNewMoon = new Date(
    date.getTime() + (daysToNew < 0.05 ? SYNODIC_MONTH : daysToNew) * 86400000
  );

  return {
    date,
    phaseFraction,
    illuminationPercent,
    ageDays,
    phaseName,
    distanceKm,
    nextFullMoon,
    nextNewMoon,
    waxing: phaseFraction < 0.5,
  };
}

export interface SubsolarPoint {
  lat: number;
  lon: number;
}

export function getSubsolarPoint(date: Date): SubsolarPoint {
  const startOfYear = Date.UTC(date.getUTCFullYear(), 0, 1);
  const dayOfYear = (date.getTime() - startOfYear) / 86400000 + 1;
  // Solar declination approximation (degrees)
  const decl = -23.44 * Math.cos(((2 * Math.PI) / 365.24) * (dayOfYear + 10));
  const utcHours =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  // Subsolar longitude: 0° at 12:00 UTC, moves westward 15°/hour
  let lon = (12 - utcHours) * 15;
  while (lon > 180) lon -= 360;
  while (lon < -180) lon += 360;
  return { lat: decl, lon };
}

/**
 * Generates an SVG polygon path representing the night-side hemisphere on a 720x360 equirectangular map.
 */
export function buildNightTerminatorPath(date: Date): string {
  const { lat: sunLat, lon: sunLon } = getSubsolarPoint(date);
  const sunLatRad = (sunLat * Math.PI) / 180;
  const points: [number, number][] = [];

  for (let lon = -180; lon <= 180; lon += 4) {
    const deltaLonRad = ((lon - sunLon) * Math.PI) / 180;
    // tan(lat) = -cos(deltaLon) / tan(sunLat)
    const tanSun = Math.abs(Math.tan(sunLatRad)) < 0.001 ? 0.001 : Math.tan(sunLatRad);
    const termLatRad = Math.atan(-Math.cos(deltaLonRad) / tanSun);
    const termLat = (termLatRad * 180) / Math.PI;
    const x = ((lon + 180) / 360) * 720;
    const y = ((90 - termLat) / 180) * 360;
    points.push([x, y]);
  }

  // Close polygon over whichever pole is currently in polar night
  const nightPoleY = sunLat >= 0 ? 360 : 0;
  const pathParts = points.map(
    ([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
  );
  pathParts.push(`L 720 ${nightPoleY} L 0 ${nightPoleY} Z`);
  return pathParts.join(' ');
}

export interface IssTelemetry {
  latitude: number;
  longitude: number;
  altitudeKm: number;
  velocityKmh: number;
  footprintKm: number;
  visibility: 'daylight' | 'eclipsed';
  timestampMs: number;
  source: 'live' | 'model';
}

const ISS_INCLINATION_DEG = 51.6416;
const ISS_PERIOD_MIN = 92.68;
const EARTH_ROTATION_DEG_PER_MIN = 0.25068447;

/**
 * Computes a deterministic ISS orbital state when external live telemetry API is unreachable.
 */
export function propagateIssModel(date: Date): IssTelemetry {
  const epochMs = Date.UTC(2026, 0, 1, 0, 0, 0);
  const minsSinceEpoch = (date.getTime() - epochMs) / 60000;
  const phaseRad = ((minsSinceEpoch % ISS_PERIOD_MIN) / ISS_PERIOD_MIN) * Math.PI * 2;
  const incRad = (ISS_INCLINATION_DEG * Math.PI) / 180;

  const latRad = Math.asin(Math.sin(incRad) * Math.sin(phaseRad));
  const orbLonRad = Math.atan2(Math.cos(incRad) * Math.sin(phaseRad), Math.cos(phaseRad));
  let lonDeg = (orbLonRad * 180) / Math.PI - minsSinceEpoch * EARTH_ROTATION_DEG_PER_MIN + 24;
  lonDeg = ((((lonDeg + 180) % 360) + 360) % 360) - 180;
  const latDeg = (latRad * 180) / Math.PI;

  // Altitude varies slightly (~415-422 km) due to Earth's oblateness
  const altitudeKm = 418.4 + 3.2 * Math.sin(phaseRad * 2);
  const velocityKmh = 27582 - (altitudeKm - 418) * 14;
  const earthR = 6371;
  const footprintKm = 2 * earthR * Math.acos(earthR / (earthR + altitudeKm));

  // Determine sunlit vs Earth shadow using angular separation from subsolar point
  const sun = getSubsolarPoint(date);
  const cosAngle =
    Math.sin(latRad) * Math.sin((sun.lat * Math.PI) / 180) +
    Math.cos(latRad) *
      Math.cos((sun.lat * Math.PI) / 180) *
      Math.cos(((lonDeg - sun.lon) * Math.PI) / 180);
  const visibility: 'daylight' | 'eclipsed' = cosAngle > -0.32 ? 'daylight' : 'eclipsed';

  return {
    latitude: latDeg,
    longitude: lonDeg,
    altitudeKm,
    velocityKmh,
    footprintKm,
    visibility,
    timestampMs: date.getTime(),
    source: 'model',
  };
}

/**
 * Projects a continuous sinusoidal ISS ground-track anchored to the current (lat, lon)
 * split into non-wrapping segments at the ±180° antimeridian.
 */
export function buildIssGroundTrackSegments(
  currentLat: number,
  currentLon: number,
  minutesSpan: number,
  direction: 1 | -1
): string[] {
  const incRad = (ISS_INCLINATION_DEG * Math.PI) / 180;
  const clampedSin = Math.max(-1, Math.min(1, Math.sin((currentLat * Math.PI) / 180) / Math.sin(incRad)));
  // Ascending phase approximation anchored cleanly to current latitude & longitude
  const u0 = Math.asin(clampedSin);
  const lon0Orb = (Math.atan2(Math.cos(incRad) * Math.sin(u0), Math.cos(u0)) * 180) / Math.PI;
  const lonOffset = currentLon - lon0Orb;

  const segments: [number, number][][] = [[]];
  let prevLon: number | null = null;

  for (let m = 0; m <= minutesSpan; m += 2) {
    const dt = m * direction;
    const u = u0 + (dt / ISS_PERIOD_MIN) * Math.PI * 2;
    const latRad = Math.asin(Math.sin(incRad) * Math.sin(u));
    const orbLonDeg = (Math.atan2(Math.cos(incRad) * Math.sin(u), Math.cos(u)) * 180) / Math.PI;
    let lonDeg = orbLonDeg + lonOffset - dt * EARTH_ROTATION_DEG_PER_MIN;
    lonDeg = ((((lonDeg + 180) % 360) + 360) % 360) - 180;
    const latDeg = (latRad * 180) / Math.PI;

    if (prevLon !== null && Math.abs(lonDeg - prevLon) > 150) {
      segments.push([]);
    }
    const x = ((lonDeg + 180) / 360) * 720;
    const y = ((90 - latDeg) / 180) * 360;
    segments[segments.length - 1].push([x, y]);
    prevLon = lonDeg;
  }

  return segments
    .filter((seg) => seg.length > 1)
    .map((seg) =>
      seg.map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
    );
}

export function describeOverflightRegion(lat: number, lon: number): string {
  if (lat > 24 && lat < 55 && lon > -130 && lon < -60) return 'North America';
  if (lat > -56 && lat < 13 && lon > -82 && lon < -34) return 'South America';
  if (lat > 35 && lat < 60 && lon > -11 && lon < 40) return 'Europe';
  if (lat > -35 && lat < 35 && lon > -18 && lon < 52) return 'Africa';
  if (lat > 8 && lat < 56 && lon >= 40 && lon < 145) return 'Asia';
  if (lat > -45 && lat < -10 && lon > 112 && lon < 155) return 'Australia & Oceania';
  if (lon > -70 && lon < 20) return 'Atlantic Ocean';
  if (lon >= 20 && lon < 115 && lat < 25) return 'Indian Ocean';
  return 'Pacific Ocean';
}

export function formatCoord(value: number, posChar: string, negChar: string): string {
  const dir = value >= 0 ? posChar : negChar;
  return `${Math.abs(value).toFixed(2)}° ${dir}`;
}
