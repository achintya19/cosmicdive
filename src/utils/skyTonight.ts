import {
  azimuthToCompass,
  computeLocalSiderealTimeHours,
  computeSolarSystemSkyPositions,
  CONSTELLATIONS,
  DEEP_SKY_OBJECTS,
  equatorialToHorizontal,
  NAMED_STARS,
  type DeepSkyObject,
  type LiveSkyPlanet,
} from '../data/starCatalog';
import { getLunarPhaseInfo } from './astronomy';

export interface SkyLocation {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  bortleEstimate: number; // 1 = pristine dark sky, 9 = inner city
  kind: 'observatory' | 'city' | 'gps' | 'custom';
}

export const SKY_LOCATIONS: SkyLocation[] = [
  // Premier Dark-Sky Observatories
  { id: 'mauna-kea', name: 'Mauna Kea', region: 'Hawaii, USA', lat: 19.8207, lon: -155.4681, bortleEstimate: 1, kind: 'observatory' },
  { id: 'atacama', name: 'Atacama (ALMA)', region: 'Chile', lat: -23.0234, lon: -67.7538, bortleEstimate: 1, kind: 'observatory' },
  { id: 'la-palma', name: 'Roque de los Muchachos', region: 'La Palma, Spain', lat: 28.7636, lon: -17.8947, bortleEstimate: 1, kind: 'observatory' },
  { id: 'aoraki', name: 'Aoraki Mt John', region: 'Tekapo, New Zealand', lat: -43.9856, lon: 170.465, bortleEstimate: 2, kind: 'observatory' },
  { id: 'jasper', name: 'Jasper Dark Sky', region: 'Alberta, Canada', lat: 52.8737, lon: -118.0814, bortleEstimate: 2, kind: 'observatory' },
  { id: 'hanle', name: 'Hanle Dark Sky Reserve', region: 'Ladakh, India', lat: 32.7794, lon: 78.9642, bortleEstimate: 1, kind: 'observatory' },
  { id: 'flagstaff', name: 'Flagstaff (Lowell)', region: 'Arizona, USA', lat: 35.1983, lon: -111.6513, bortleEstimate: 3, kind: 'observatory' },

  // Major Global Cities
  { id: 'new-york', name: 'New York', region: 'USA', lat: 40.7128, lon: -74.006, bortleEstimate: 8, kind: 'city' },
  { id: 'los-angeles', name: 'Los Angeles', region: 'USA', lat: 34.0522, lon: -118.2437, bortleEstimate: 8, kind: 'city' },
  { id: 'san-francisco', name: 'San Francisco', region: 'USA', lat: 37.7749, lon: -122.4194, bortleEstimate: 8, kind: 'city' },
  { id: 'london', name: 'London (Greenwich)', region: 'United Kingdom', lat: 51.4769, lon: -0.0005, bortleEstimate: 8, kind: 'city' },
  { id: 'paris', name: 'Paris', region: 'France', lat: 48.8566, lon: 2.3522, bortleEstimate: 8, kind: 'city' },
  { id: 'berlin', name: 'Berlin', region: 'Germany', lat: 52.52, lon: 13.405, bortleEstimate: 7, kind: 'city' },
  { id: 'reykjavik', name: 'Reykjavik', region: 'Iceland', lat: 64.1466, lon: -21.9426, bortleEstimate: 5, kind: 'city' },
  { id: 'bengaluru', name: 'Bengaluru', region: 'India', lat: 12.9716, lon: 77.5946, bortleEstimate: 8, kind: 'city' },
  { id: 'mumbai', name: 'Mumbai', region: 'India', lat: 19.076, lon: 72.8777, bortleEstimate: 9, kind: 'city' },
  { id: 'new-delhi', name: 'New Delhi', region: 'India', lat: 28.6139, lon: 77.209, bortleEstimate: 9, kind: 'city' },
  { id: 'tokyo', name: 'Tokyo', region: 'Japan', lat: 35.6762, lon: 139.6503, bortleEstimate: 9, kind: 'city' },
  { id: 'singapore', name: 'Singapore', region: 'Singapore', lat: 1.3521, lon: 103.8198, bortleEstimate: 9, kind: 'city' },
  { id: 'dubai', name: 'Dubai', region: 'UAE', lat: 25.2048, lon: 55.2708, bortleEstimate: 8, kind: 'city' },
  { id: 'sydney', name: 'Sydney', region: 'Australia', lat: -33.8688, lon: 151.2093, bortleEstimate: 7, kind: 'city' },
  { id: 'cairo', name: 'Cairo', region: 'Egypt', lat: 30.0444, lon: 31.2357, bortleEstimate: 8, kind: 'city' },
  { id: 'cape-town', name: 'Cape Town', region: 'South Africa', lat: -33.9249, lon: 18.4241, bortleEstimate: 6, kind: 'city' },
  { id: 'sao-paulo', name: 'São Paulo', region: 'Brazil', lat: -23.5505, lon: -46.6333, bortleEstimate: 9, kind: 'city' },
  { id: 'toronto', name: 'Toronto', region: 'Canada', lat: 43.6532, lon: -79.3832, bortleEstimate: 8, kind: 'city' },
];

export interface MeteorShowerDef {
  id: string;
  name: string;
  parentBody: string;
  startMonth: number; // 1-12
  startDay: number;
  peakMonth: number;
  peakDay: number;
  endMonth: number;
  endDay: number;
  zhr: number; // Zenithal Hourly Rate at peak
  velocityKms: number;
  radiantRaHours: number;
  radiantDecDeg: number;
  constellation: string;
  summary: string;
}

export const METEOR_SHOWERS: MeteorShowerDef[] = [
  {
    id: 'quadrantids',
    name: 'Quadrantids',
    parentBody: 'Asteroid 2003 EH1',
    startMonth: 12,
    startDay: 28,
    peakMonth: 1,
    peakDay: 3,
    endMonth: 1,
    endDay: 12,
    zhr: 110,
    velocityKms: 41,
    radiantRaHours: 15.3,
    radiantDecDeg: 49.5,
    constellation: 'Boötes',
    summary: 'Sharp, brief early-January peak producing bright blue-white fireballs before dawn.',
  },
  {
    id: 'lyrids',
    name: 'Lyrids',
    parentBody: 'Comet C/1861 G1 (Thatcher)',
    startMonth: 4,
    startDay: 14,
    peakMonth: 4,
    peakDay: 22,
    endMonth: 4,
    endDay: 30,
    zhr: 18,
    velocityKms: 49,
    radiantRaHours: 18.1,
    radiantDecDeg: 34.0,
    constellation: 'Lyra',
    summary: 'One of the oldest recorded showers (2,700 years), radiating near Vega with glowing dust trains.',
  },
  {
    id: 'eta-aquariids',
    name: 'Eta Aquariids',
    parentBody: 'Comet 1P/Halley',
    startMonth: 4,
    startDay: 19,
    peakMonth: 5,
    peakDay: 6,
    endMonth: 5,
    endDay: 28,
    zhr: 50,
    velocityKms: 66,
    radiantRaHours: 22.5,
    radiantDecDeg: -1.0,
    constellation: 'Aquarius',
    summary: 'Swift Halley’s Comet debris producing long grazing earthgrazers best seen before sunrise.',
  },
  {
    id: 'delta-aquariids',
    name: 'Southern Delta Aquariids',
    parentBody: 'Comet 96P/Machholz',
    startMonth: 7,
    startDay: 12,
    peakMonth: 7,
    peakDay: 30,
    endMonth: 8,
    endDay: 23,
    zhr: 25,
    velocityKms: 41,
    radiantRaHours: 22.7,
    radiantDecDeg: -16.4,
    constellation: 'Aquarius',
    summary: 'Steady mid-summer stream favoring southern and tropical latitudes, overlapping early Perseids.',
  },
  {
    id: 'perseids',
    name: 'Perseids',
    parentBody: 'Comet 109P/Swift-Tuttle',
    startMonth: 7,
    startDay: 17,
    peakMonth: 8,
    peakDay: 12,
    endMonth: 8,
    endDay: 24,
    zhr: 100,
    velocityKms: 59,
    radiantRaHours: 3.2,
    radiantDecDeg: 58.0,
    constellation: 'Perseus',
    summary: 'Beloved August display famous for warm-night viewing, fast bright trails, and frequent fireballs.',
  },
  {
    id: 'draconids',
    name: 'Draconids',
    parentBody: 'Comet 21P/Giacobini-Zinner',
    startMonth: 10,
    startDay: 6,
    peakMonth: 10,
    peakDay: 8,
    endMonth: 10,
    endDay: 10,
    zhr: 10,
    velocityKms: 20,
    radiantRaHours: 17.5,
    radiantDecDeg: 54.0,
    constellation: 'Draco',
    summary: 'Unusual evening-peak shower with slow, graceful meteors visible right after dusk.',
  },
  {
    id: 'orionids',
    name: 'Orionids',
    parentBody: 'Comet 1P/Halley',
    startMonth: 10,
    startDay: 2,
    peakMonth: 10,
    peakDay: 21,
    endMonth: 11,
    endDay: 7,
    zhr: 20,
    velocityKms: 66,
    radiantRaHours: 6.3,
    radiantDecDeg: 16.0,
    constellation: 'Orion',
    summary: 'Earth’s second annual pass through Halley’s dust trail, striking high above Betelgeuse.',
  },
  {
    id: 'leonids',
    name: 'Leonids',
    parentBody: 'Comet 55P/Tempel-Tuttle',
    startMonth: 11,
    startDay: 6,
    peakMonth: 11,
    peakDay: 17,
    endMonth: 11,
    endDay: 30,
    zhr: 15,
    velocityKms: 71,
    radiantRaHours: 10.1,
    radiantDecDeg: 22.0,
    constellation: 'Leo',
    summary: 'Among the fastest meteors in the Solar System, occasionally erupting into historic meteor storms.',
  },
  {
    id: 'geminids',
    name: 'Geminids',
    parentBody: 'Asteroid 3200 Phaethon',
    startMonth: 12,
    startDay: 4,
    peakMonth: 12,
    peakDay: 14,
    endMonth: 12,
    endDay: 20,
    zhr: 120,
    velocityKms: 35,
    radiantRaHours: 7.5,
    radiantDecDeg: 33.0,
    constellation: 'Gemini',
    summary: 'The year’s strongest, most reliable shower — bright, colorful, medium-speed meteors visible all night.',
  },
  {
    id: 'ursids',
    name: 'Ursids',
    parentBody: 'Comet 8P/Tuttle',
    startMonth: 12,
    startDay: 17,
    peakMonth: 12,
    peakDay: 22,
    endMonth: 12,
    endDay: 26,
    zhr: 10,
    velocityKms: 33,
    radiantRaHours: 14.5,
    radiantDecDeg: 76.0,
    constellation: 'Ursa Minor',
    summary: 'Solstice-week northern shower radiating near the Little Dipper’s bowl.',
  },
];

export type SkyDarknessStage =
  | 'daylight'
  | 'civil'
  | 'nautical'
  | 'astronomical'
  | 'dark';

export interface SkyDarknessInfo {
  stage: SkyDarknessStage;
  label: string;
  shortLabel: string;
  description: string;
  colorClass: string;
  dotColor: string;
}

export function classifySunAltitude(sunAltDeg: number): SkyDarknessInfo {
  if (sunAltDeg > -0.833) {
    return {
      stage: 'daylight',
      label: 'Daylight',
      shortLabel: 'Day',
      description: 'Sun is above the horizon — only the Sun, bright Moon, and Venus (with optics) are visible.',
      colorClass: 'text-amber-300',
      dotColor: '#FCD34D',
    };
  }
  if (sunAltDeg > -6) {
    return {
      stage: 'civil',
      label: 'Civil Twilight',
      shortLabel: 'Civil',
      description: 'Bright twilight glow — Venus, Jupiter, Sirius, and the Moon emerge first.',
      colorClass: 'text-orange-300',
      dotColor: '#FB923C',
    };
  }
  if (sunAltDeg > -12) {
    return {
      stage: 'nautical',
      label: 'Nautical Twilight',
      shortLabel: 'Nautical',
      description: 'Major constellations and navigation stars appear clearly against deep indigo skies.',
      colorClass: 'text-sky-300',
      dotColor: '#38BDF8',
    };
  }
  if (sunAltDeg > -18) {
    return {
      stage: 'astronomical',
      label: 'Astronomical Twilight',
      shortLabel: 'Astro',
      description: 'Nearly dark — planets, star clusters, and bright nebulae are sharp; faint galaxies improve shortly.',
      colorClass: 'text-indigo-300',
      dotColor: '#818CF8',
    };
  }
  return {
    stage: 'dark',
    label: 'True Dark Sky',
    shortLabel: 'Dark Sky',
    description: 'Sun is more than 18° below the horizon — prime deep-sky darkness for galaxies, nebulae & Milky Way.',
    colorClass: 'text-emerald-300',
    dotColor: '#34D399',
  };
}

/**
 * Estimates the local civil timezone offset (in hours from UTC) from longitude.
 * Uses quarter-hour clamping to the nearest standard hour offset (-12 to +14).
 */
export function getLocationUtcOffsetHours(lon: number): number {
  const rounded = Math.round(lon / 15);
  return Math.max(-12, Math.min(14, rounded));
}

/**
 * Formats an instant `Date` in the observer's local solar/zone clock (`HH:MM`).
 */
export function formatLocalTime(date: Date | null, utcOffsetHours: number): string {
  if (!date) return '—';
  const shifted = new Date(date.getTime() + utcOffsetHours * 3600000);
  const hh = String(shifted.getUTCHours()).padStart(2, '0');
  const mm = String(shifted.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatLocalDateShort(date: Date, utcOffsetHours: number): string {
  const shifted = new Date(date.getTime() + utcOffsetHours * 3600000);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return `${days[shifted.getUTCDay()]}, ${months[shifted.getUTCMonth()]} ${shifted.getUTCDate()}`;
}

export function getLocalNoonAnchorMs(dateStr: string, utcOffsetHours: number): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return Date.now();
  // Local 12:00 (noon) of dateStr expressed in UTC ms
  return Date.UTC(y, m - 1, d, 12, 0, 0) - utcOffsetHours * 3600000;
}

export function formatUtcOffsetLabel(offsetHours: number): string {
  if (offsetHours === 0) return 'UTC±0';
  return `UTC${offsetHours > 0 ? '+' : '−'}${Math.abs(offsetHours)}`;
}

export interface NightSamplePoint {
  offsetMinutes: number; // 0 = Local 12:00 Noon, 720 = Local Midnight, 1440 = Next Noon
  timestampMs: number;
  sunAltDeg: number;
  moonAltDeg: number;
  stage: SkyDarknessStage;
}

export interface NightSchedule {
  noonStartMs: number;
  sunset: Date | null;
  civilDusk: Date | null;
  nauticalDusk: Date | null;
  astroDusk: Date | null;
  astroDawn: Date | null;
  nauticalDawn: Date | null;
  civilDawn: Date | null;
  sunrise: Date | null;
  moonrise: Date | null;
  moonset: Date | null;
  darkHours: number;
  midnightMs: number;
  samples: NightSamplePoint[];
}

function getSunAndMoonAlt(timestampMs: number, lat: number, lon: number): { sunAlt: number; moonAlt: number } {
  const d = new Date(timestampMs);
  const lst = computeLocalSiderealTimeHours(d, lon);
  const bodies = computeSolarSystemSkyPositions(d);
  const sun = bodies[0];
  const moon = bodies[1];
  const sunAlt = equatorialToHorizontal(sun.raHours, sun.decDeg, lst, lat).altDeg;
  const moonAlt = equatorialToHorizontal(moon.raHours, moon.decDeg, lst, lat).altDeg;
  return { sunAlt, moonAlt };
}

function refineCrossing(
  t0: number,
  t1: number,
  v0: number,
  v1: number,
  threshold: number
): Date {
  const frac = Math.abs(v1 - v0) > 1e-5 ? (threshold - v0) / (v1 - v0) : 0.5;
  return new Date(t0 + Math.max(0, Math.min(1, frac)) * (t1 - t0));
}

/**
 * Computes the complete 24-hour observing night window from Local 12:00 Noon to Next Day 12:00 Noon.
 */
export function computeNightSchedule(
  dateStr: string,
  lat: number,
  lon: number
): NightSchedule {
  const utcOffset = getLocationUtcOffsetHours(lon);
  const noonStartMs = getLocalNoonAnchorMs(dateStr, utcOffset);
  const stepMin = 10;
  const samples: NightSamplePoint[] = [];

  let sunset: Date | null = null;
  let civilDusk: Date | null = null;
  let nauticalDusk: Date | null = null;
  let astroDusk: Date | null = null;
  let astroDawn: Date | null = null;
  let nauticalDawn: Date | null = null;
  let civilDawn: Date | null = null;
  let sunrise: Date | null = null;
  let moonrise: Date | null = null;
  let moonset: Date | null = null;
  let darkMinutes = 0;

  let prevT = noonStartMs;
  let prevSun = 0;
  let prevMoon = 0;

  for (let m = 0; m <= 1440; m += stepMin) {
    const t = noonStartMs + m * 60000;
    const { sunAlt, moonAlt } = getSunAndMoonAlt(t, lat, lon);
    const stage = classifySunAltitude(sunAlt).stage;
    samples.push({
      offsetMinutes: m,
      timestampMs: t,
      sunAltDeg: sunAlt,
      moonAltDeg: moonAlt,
      stage,
    });

    if (m > 0) {
      if (sunAlt <= -18 && prevSun <= -18) {
        darkMinutes += stepMin;
      } else if (sunAlt <= -18 || prevSun <= -18) {
        darkMinutes += stepMin * 0.5;
      }

      // Descending crossings (evening)
      if (prevSun >= -0.833 && sunAlt < -0.833 && !sunset) {
        sunset = refineCrossing(prevT, t, prevSun, sunAlt, -0.833);
      }
      if (prevSun >= -6 && sunAlt < -6 && !civilDusk) {
        civilDusk = refineCrossing(prevT, t, prevSun, sunAlt, -6);
      }
      if (prevSun >= -12 && sunAlt < -12 && !nauticalDusk) {
        nauticalDusk = refineCrossing(prevT, t, prevSun, sunAlt, -12);
      }
      if (prevSun >= -18 && sunAlt < -18 && !astroDusk) {
        astroDusk = refineCrossing(prevT, t, prevSun, sunAlt, -18);
      }

      // Ascending crossings (morning)
      if (prevSun < -18 && sunAlt >= -18 && !astroDawn) {
        astroDawn = refineCrossing(prevT, t, prevSun, sunAlt, -18);
      }
      if (prevSun < -12 && sunAlt >= -12 && !nauticalDawn) {
        nauticalDawn = refineCrossing(prevT, t, prevSun, sunAlt, -12);
      }
      if (prevSun < -6 && sunAlt >= -6 && !civilDawn) {
        civilDawn = refineCrossing(prevT, t, prevSun, sunAlt, -6);
      }
      if (prevSun < -0.833 && sunAlt >= -0.833 && !sunrise) {
        sunrise = refineCrossing(prevT, t, prevSun, sunAlt, -0.833);
      }

      // Moon crossings
      if (prevMoon < -0.5 && moonAlt >= -0.5 && !moonrise) {
        moonrise = refineCrossing(prevT, t, prevMoon, moonAlt, -0.5);
      }
      if (prevMoon >= -0.5 && moonAlt < -0.5 && !moonset) {
        moonset = refineCrossing(prevT, t, prevMoon, moonAlt, -0.5);
      }
    }

    prevT = t;
    prevSun = sunAlt;
    prevMoon = moonAlt;
  }

  return {
    noonStartMs,
    sunset,
    civilDusk,
    nauticalDusk,
    astroDusk,
    astroDawn,
    nauticalDawn,
    civilDawn,
    sunrise,
    moonrise,
    moonset,
    darkHours: darkMinutes / 60,
    midnightMs: noonStartMs + 720 * 60000,
    samples,
  };
}

export interface SkyPlanetReport {
  planet: LiveSkyPlanet;
  altDeg: number;
  azDeg: number;
  compass: string;
  visibilityStatus: 'prime' | 'visible' | 'low' | 'daylight' | 'below';
  statusLabel: string;
  equipment: string;
  riseTime: Date | null;
  setTime: Date | null;
  maxAltDeg: number;
}

export interface SkyConstellationReport {
  id: string;
  name: string;
  latinSubtitle: string;
  season: string;
  accentColor: string;
  altDeg: number;
  azDeg: number;
  compass: string;
  brightestStarName: string;
  brightestStarId: string;
}

export interface SkyDeepSkyReport {
  dso: DeepSkyObject;
  altDeg: number;
  azDeg: number;
  compass: string;
  equipment: string;
}

export interface SkyMeteorReport {
  shower: MeteorShowerDef;
  status: 'peak' | 'active' | 'upcoming';
  daysFromPeak: number;
  radiantAltDeg: number;
  radiantCompass: string;
  moonInterference: 'Low' | 'Moderate' | 'High';
}

export interface StargazingSnapshot {
  date: Date;
  lstHours: number;
  sunAltDeg: number;
  sunAzDeg: number;
  moonAltDeg: number;
  moonAzDeg: number;
  moonIllumination: number;
  moonPhaseName: string;
  darkness: SkyDarknessInfo;
  stargazingScore: number; // 0-100
  scoreVerdict: string;
  observingAdvice: string;
  planets: SkyPlanetReport[];
  constellations: SkyConstellationReport[];
  brightStars: {
    id: string;
    name: string;
    constellationName: string;
    mag: number;
    color: string;
    altDeg: number;
    azDeg: number;
    compass: string;
  }[];
  deepSky: SkyDeepSkyReport[];
  meteors: SkyMeteorReport[];
}

function dayOfYearUtc(d: Date): number {
  const start = Date.UTC(d.getUTCFullYear(), 0, 1);
  return Math.floor((d.getTime() - start) / 86400000) + 1;
}

function monthDayToDoy(month: number, day: number): number {
  const ref = Date.UTC(2026, month - 1, day);
  const start = Date.UTC(2026, 0, 1);
  return Math.floor((ref - start) / 86400000) + 1;
}

function cyclicDayDiff(targetDoy: number, currentDoy: number): number {
  let diff = targetDoy - currentDoy;
  if (diff > 183) diff -= 365;
  if (diff < -183) diff += 365;
  return diff;
}

function isWithinShowerWindow(currentDoy: number, startDoy: number, endDoy: number): boolean {
  if (startDoy <= endDoy) {
    return currentDoy >= startDoy && currentDoy <= endDoy;
  }
  // Wraps across New Year (e.g. Quadrantids Dec 28 – Jan 12)
  return currentDoy >= startDoy || currentDoy <= endDoy;
}

function computeBodyRiseSetMax(
  raHours: number,
  decDeg: number,
  noonStartMs: number,
  lat: number,
  lon: number
): { riseTime: Date | null; setTime: Date | null; maxAltDeg: number } {
  let riseTime: Date | null = null;
  let setTime: Date | null = null;
  let maxAltDeg = -90;
  let prevAlt: number | null = null;
  let prevT = noonStartMs;

  for (let m = 0; m <= 1440; m += 20) {
    const t = noonStartMs + m * 60000;
    const lst = computeLocalSiderealTimeHours(new Date(t), lon);
    const alt = equatorialToHorizontal(raHours, decDeg, lst, lat).altDeg;
    if (alt > maxAltDeg) maxAltDeg = alt;
    if (prevAlt !== null) {
      if (prevAlt < 0 && alt >= 0 && !riseTime) {
        riseTime = refineCrossing(prevT, t, prevAlt, alt, 0);
      }
      if (prevAlt >= 0 && alt < 0 && !setTime) {
        setTime = refineCrossing(prevT, t, prevAlt, alt, 0);
      }
    }
    prevAlt = alt;
    prevT = t;
  }

  return { riseTime, setTime, maxAltDeg };
}

/**
 * Computes the full real-time Sky Tonight & Stargazing report for any observer location and scrubbed timestamp.
 */
export function computeStargazingSnapshot(
  date: Date,
  location: SkyLocation,
  noonStartMs: number
): StargazingSnapshot {
  const lstHours = computeLocalSiderealTimeHours(date, location.lon);
  const bodies = computeSolarSystemSkyPositions(date);
  const sun = bodies[0];
  const moon = bodies[1];
  const sunHoriz = equatorialToHorizontal(sun.raHours, sun.decDeg, lstHours, location.lat);
  const moonHoriz = equatorialToHorizontal(moon.raHours, moon.decDeg, lstHours, location.lat);
  const lunarInfo = getLunarPhaseInfo(date);
  const darkness = classifySunAltitude(sunHoriz.altDeg);

  // Stargazing score (0–100): solar darkness + moon glare + site darkness (Bortle)
  let rawScore = 0;
  if (sunHoriz.altDeg <= -18) rawScore = 96;
  else if (sunHoriz.altDeg <= -12) rawScore = 76;
  else if (sunHoriz.altDeg <= -6) rawScore = 44;
  else if (sunHoriz.altDeg <= -0.833) rawScore = 18;
  else rawScore = 4;

  // Moon glare penalty only when the Moon is above the horizon during dark/twilight hours
  if (moonHoriz.altDeg > 0 && sunHoriz.altDeg < -6) {
    const altFactor = Math.min(1, moonHoriz.altDeg / 45);
    const moonPenalty = (lunarInfo.illuminationPercent / 100) * 34 * altFactor;
    rawScore -= moonPenalty;
  }

  // Light pollution adjustment (Bortle 1–9)
  if (sunHoriz.altDeg < -6) {
    rawScore -= Math.max(0, (location.bortleEstimate - 2) * 2.2);
  }

  const stargazingScore = Math.max(0, Math.min(100, Math.round(rawScore)));

  let scoreVerdict = 'Daylight Sky';
  let observingAdvice =
    'Scrub forward to Astronomical Dusk to preview tonight’s planets, Milky Way, and deep-sky targets.';

  if (sunHoriz.altDeg <= -18) {
    if (stargazingScore >= 82) {
      scoreVerdict = 'Prime Dark-Sky Window';
      observingAdvice =
        'Exceptional darkness with minimal lunar interference — ideal for galaxies, nebulae, and the Milky Way.';
    } else if (stargazingScore >= 62) {
      scoreVerdict = 'Good Stargazing Conditions';
      observingAdvice =
        moonHoriz.altDeg > 0 && lunarInfo.illuminationPercent > 45
          ? 'Moonlight washes out faint nebulae, but planets, bright star clusters, and lunar craters look crisp.'
          : 'Great window for constellations, bright open clusters, double stars, and planets.';
    } else {
      scoreVerdict = 'Bright Moon / Urban Glow';
      observingAdvice =
        'Focus on high-contrast targets: Jupiter, Saturn, Mars, bright stars, and Moon crater shadows along the terminator.';
    }
  } else if (sunHoriz.altDeg <= -12) {
    scoreVerdict = 'Astronomical Twilight';
    observingAdvice =
      'Sky is nearly dark — bright constellations, star clusters, and planets stand out sharply.';
  } else if (sunHoriz.altDeg <= -6) {
    scoreVerdict = 'Nautical Twilight';
    observingAdvice =
      'Bright planets (Venus, Jupiter, Saturn) and 1st-magnitude stars are easy to spot as the horizon fades.';
  } else if (sunHoriz.altDeg <= -0.833) {
    scoreVerdict = 'Golden / Civil Twilight';
    observingAdvice =
      'Watch the western or eastern twilight belt for Venus, Mercury, and the crescent Moon.';
  }

  // Planets + Moon report (exclude Sun from planet cards)
  const planets: SkyPlanetReport[] = bodies
    .filter((b) => b.id !== 'sun')
    .map((planet) => {
      const horiz = equatorialToHorizontal(planet.raHours, planet.decDeg, lstHours, location.lat);
      const { riseTime, setTime, maxAltDeg } = computeBodyRiseSetMax(
        planet.raHours,
        planet.decDeg,
        noonStartMs,
        location.lat,
        location.lon
      );

      let visibilityStatus: SkyPlanetReport['visibilityStatus'] = 'below';
      let statusLabel = 'Below Horizon';

      if (horiz.altDeg <= 0) {
        visibilityStatus = 'below';
        statusLabel = 'Below Horizon';
      } else if (sunHoriz.altDeg > -4 && planet.id !== 'moon' && planet.id !== 'venus') {
        visibilityStatus = 'daylight';
        statusLabel = 'Hidden in Daylight';
      } else if (horiz.altDeg >= 20) {
        visibilityStatus = 'prime';
        statusLabel = 'Prime Elevation';
      } else if (horiz.altDeg >= 8) {
        visibilityStatus = 'visible';
        statusLabel = 'Visible Now';
      } else {
        visibilityStatus = 'low';
        statusLabel = 'Low on Horizon';
      }

      const equipment =
        planet.id === 'saturn'
          ? 'Naked Eye · Rings in Telescope'
          : planet.id === 'jupiter'
            ? 'Naked Eye · 4 Moons in Binoculars'
            : planet.id === 'mercury'
              ? 'Clear Low Horizon · Binoculars'
              : planet.id === 'moon'
                ? 'Naked Eye · Craters in Binoculars'
                : 'Naked Eye';

      return {
        planet,
        altDeg: horiz.altDeg,
        azDeg: horiz.azDeg,
        compass: azimuthToCompass(horiz.azDeg),
        visibilityStatus,
        statusLabel,
        equipment,
        riseTime,
        setTime,
        maxAltDeg,
      };
    });

  // Constellations ranked by elevation
  const constellations: SkyConstellationReport[] = CONSTELLATIONS.map((c) => {
    const horiz = equatorialToHorizontal(c.labelRa, c.labelDec, lstHours, location.lat);
    const stars = NAMED_STARS.filter((s) => s.constellationId === c.id).sort((a, b) => a.mag - b.mag);
    const lead = stars[0];
    return {
      id: c.id,
      name: c.name,
      latinSubtitle: c.latinSubtitle,
      season: c.season,
      accentColor: c.accentColor,
      altDeg: horiz.altDeg,
      azDeg: horiz.azDeg,
      compass: azimuthToCompass(horiz.azDeg),
      brightestStarName: lead?.name ?? c.name,
      brightestStarId: lead?.id ?? 'sirius',
    };
  }).sort((a, b) => b.altDeg - a.altDeg);

  // Brightest visible stars
  const constMap = new Map(CONSTELLATIONS.map((c) => [c.id, c.name]));
  const brightStars = NAMED_STARS.filter((s) => s.mag <= 1.35)
    .map((s) => {
      const horiz = equatorialToHorizontal(s.raHours, s.decDeg, lstHours, location.lat);
      return {
        id: s.id,
        name: s.name,
        constellationName: constMap.get(s.constellationId) ?? 'Navigation Star',
        mag: s.mag,
        color: s.color,
        altDeg: horiz.altDeg,
        azDeg: horiz.azDeg,
        compass: azimuthToCompass(horiz.azDeg),
      };
    })
    .filter((s) => s.altDeg > 5)
    .sort((a, b) => a.mag - b.mag)
    .slice(0, 8);

  // Deep-sky objects ranked by elevation
  const deepSky: SkyDeepSkyReport[] = DEEP_SKY_OBJECTS.map((dso) => {
    const horiz = equatorialToHorizontal(dso.raHours, dso.decDeg, lstHours, location.lat);
    const equipment =
      dso.mag <= 4.2
        ? 'Naked Eye / Binoculars'
        : dso.mag <= 6.8
          ? 'Binoculars / Small Scope'
          : 'Telescope (4"+ Aperture)';
    return {
      dso,
      altDeg: horiz.altDeg,
      azDeg: horiz.azDeg,
      compass: azimuthToCompass(horiz.azDeg),
      equipment,
    };
  })
    .filter((item) => item.altDeg > 10)
    .sort((a, b) => b.altDeg - a.altDeg);

  // Active & upcoming meteor showers for the scrubbed date
  const curDoy = dayOfYearUtc(date);
  const meteors: SkyMeteorReport[] = METEOR_SHOWERS.map((shower) => {
    const startDoy = monthDayToDoy(shower.startMonth, shower.startDay);
    const peakDoy = monthDayToDoy(shower.peakMonth, shower.peakDay);
    const endDoy = monthDayToDoy(shower.endMonth, shower.endDay);
    const daysFromPeak = cyclicDayDiff(peakDoy, curDoy);
    const isActive = isWithinShowerWindow(curDoy, startDoy, endDoy);
    const status: SkyMeteorReport['status'] =
      Math.abs(daysFromPeak) <= 2 ? 'peak' : isActive ? 'active' : 'upcoming';

    const radHoriz = equatorialToHorizontal(
      shower.radiantRaHours,
      shower.radiantDecDeg,
      lstHours,
      location.lat
    );

    const moonInterference: SkyMeteorReport['moonInterference'] =
      lunarInfo.illuminationPercent < 30
        ? 'Low'
        : lunarInfo.illuminationPercent < 70
          ? 'Moderate'
          : 'High';

    return {
      shower,
      status,
      daysFromPeak,
      radiantAltDeg: radHoriz.altDeg,
      radiantCompass: azimuthToCompass(radHoriz.azDeg),
      moonInterference,
    };
  }).sort((a, b) => {
    const rank = (s: SkyMeteorReport['status']) => (s === 'peak' ? 0 : s === 'active' ? 1 : 2);
    if (rank(a.status) !== rank(b.status)) return rank(a.status) - rank(b.status);
    const distA = a.daysFromPeak >= 0 ? a.daysFromPeak : a.daysFromPeak + 365;
    const distB = b.daysFromPeak >= 0 ? b.daysFromPeak : b.daysFromPeak + 365;
    return distA - distB;
  });

  return {
    date,
    lstHours,
    sunAltDeg: sunHoriz.altDeg,
    sunAzDeg: sunHoriz.azDeg,
    moonAltDeg: moonHoriz.altDeg,
    moonAzDeg: moonHoriz.azDeg,
    moonIllumination: lunarInfo.illuminationPercent,
    moonPhaseName: lunarInfo.phaseName,
    darkness,
    stargazingScore,
    scoreVerdict,
    observingAdvice,
    planets,
    constellations,
    brightStars,
    deepSky,
    meteors,
  };
}
