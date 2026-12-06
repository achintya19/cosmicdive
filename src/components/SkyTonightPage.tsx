import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Eye,
  Globe,
  LocateFixed,
  MapPin,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
  Sunrise,
  Sunset,
  Telescope,
  X,
} from 'lucide-react';
import { formatRA } from '../data/starCatalog';
import { ROUTES } from '../lib/routes';
import { formatCoord, getLunarPhaseInfo } from '../utils/astronomy';
import {
  computeNightSchedule,
  computeStargazingSnapshot,
  formatLocalDateShort,
  formatLocalTime,
  formatUtcOffsetLabel,
  getLocationUtcOffsetHours,
  SKY_LOCATIONS,
  type SkyDarknessStage,
  type SkyLocation,
} from '../utils/skyTonight';
import { RevealOnScroll } from './MotionPrimitives';

type GuideTab = 'planets' | 'constellations' | 'deepsky' | 'meteors';
type PlayRate = 0 | 1 | 3; // 0 = paused, 1 = 15m/s, 3 = 45m/s

const LOCATION_STORAGE_KEY = 'meridian-sky-tonight-location';

function toDateInputString(d: Date, utcOffsetHours: number): string {
  const shifted = new Date(d.getTime() + utcOffsetHours * 3600000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, '0');
  const day = String(shifted.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysToDateStr(dateStr: string, deltaDays: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const base = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + deltaDays, 12, 0, 0));
  return `${base.getUTCFullYear()}-${String(base.getUTCMonth() + 1).padStart(2, '0')}-${String(base.getUTCDate()).padStart(2, '0')}`;
}

function getObservingNightDefaults(now: Date, utcOffsetHours: number): {
  dateStr: string;
  offsetMinutes: number;
} {
  const shifted = new Date(now.getTime() + utcOffsetHours * 3600000);
  const localHour = shifted.getUTCHours() + shifted.getUTCMinutes() / 60;
  // Observing night runs from Local 12:00 Noon to Next Day 12:00 Noon
  if (localHour < 12) {
    const prevDate = new Date(shifted.getTime() - 86400000);
    const dateStr = `${prevDate.getUTCFullYear()}-${String(prevDate.getUTCMonth() + 1).padStart(2, '0')}-${String(prevDate.getUTCDate()).padStart(2, '0')}`;
    const offsetMinutes = Math.round(((localHour + 12) * 60) / 5) * 5;
    return { dateStr, offsetMinutes: Math.max(0, Math.min(1440, offsetMinutes)) };
  }
  const dateStr = toDateInputString(now, utcOffsetHours);
  const offsetMinutes = Math.round(((localHour - 12) * 60) / 5) * 5;
  return { dateStr, offsetMinutes: Math.max(0, Math.min(1440, offsetMinutes)) };
}

function loadStoredLocation(): SkyLocation {
  try {
    const raw = window.localStorage.getItem(LOCATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SkyLocation;
      if (
        parsed &&
        typeof parsed.lat === 'number' &&
        typeof parsed.lon === 'number' &&
        typeof parsed.name === 'string'
      ) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage issues
  }
  return SKY_LOCATIONS[0];
}

function stageBandFill(stage: SkyDarknessStage): string {
  switch (stage) {
    case 'daylight':
      return 'rgba(251, 191, 36, 0.16)';
    case 'civil':
      return 'rgba(251, 146, 60, 0.22)';
    case 'nautical':
      return 'rgba(56, 189, 248, 0.22)';
    case 'astronomical':
      return 'rgba(99, 102, 241, 0.24)';
    case 'dark':
      return 'rgba(16, 185, 129, 0.14)';
  }
}

export function SkyTonightPage() {
  const [location, setLocation] = useState<SkyLocation>(() => loadStoredLocation());
  const utcOffset = useMemo(() => getLocationUtcOffsetHours(location.lon), [location.lon]);

  const initialNight = useMemo(() => getObservingNightDefaults(new Date(), utcOffset), [utcOffset]);
  const [dateStr, setDateStr] = useState<string>(() => initialNight.dateStr);
  // Default scrubber to live time (or evening 21:00 if currently daytime? Keep live time so users see real-time immediately + 1-click "Tonight's Dark Sky" button!)
  const [offsetMinutes, setOffsetMinutes] = useState<number>(() => initialNight.offsetMinutes);
  const [playRate, setPlayRate] = useState<PlayRate>(0);

  // Dynamic location controls
  const [locationPickerOpen, setLocationPickerOpen] = useState<boolean>(false);
  const [locationSearch, setLocationSearch] = useState<string>('');
  const [customLat, setCustomLat] = useState<string>(location.lat.toFixed(4));
  const [customLon, setCustomLon] = useState<string>(location.lon.toFixed(4));
  const [customLabel, setCustomLabel] = useState<string>('');
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'active' | 'denied'>('idle');

  // Guide tab
  const [guideTab, setGuideTab] = useState<GuideTab>(() => {
    if (typeof window === 'undefined') return 'planets';
    const tabParam = new URLSearchParams(window.location.search).get('tab');
    if (tabParam === 'constellations' || tabParam === 'deepsky' || tabParam === 'meteors') {
      return tabParam;
    }
    return 'planets';
  });

  const chartRef = useRef<SVGSVGElement | null>(null);
  const draggingChartRef = useRef<boolean>(false);

  const persistLocation = useCallback((loc: SkyLocation) => {
    setLocation(loc);
    setCustomLat(loc.lat.toFixed(4));
    setCustomLon(loc.lon.toFixed(4));
    try {
      window.localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(loc));
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Time-lapse scrubber animation
  useEffect(() => {
    if (playRate === 0) return;
    const step = playRate === 1 ? 5 : 15;
    const timer = window.setInterval(() => {
      setOffsetMinutes((prev) => {
        const next = prev + step;
        if (next > 1440) {
          setDateStr((d) => addDaysToDateStr(d, 1));
          return 0;
        }
        return next;
      });
    }, 320);
    return () => window.clearInterval(timer);
  }, [playRate]);

  const schedule = useMemo(
    () => computeNightSchedule(dateStr, location.lat, location.lon),
    [dateStr, location.lat, location.lon]
  );

  const scrubbedDate = useMemo(
    () => new Date(schedule.noonStartMs + offsetMinutes * 60000),
    [schedule.noonStartMs, offsetMinutes]
  );

  const snapshot = useMemo(
    () => computeStargazingSnapshot(scrubbedDate, location, schedule.noonStartMs),
    [scrubbedDate, location, schedule.noonStartMs]
  );

  const filteredLocations = useMemo(() => {
    const q = locationSearch.trim().toLowerCase();
    if (!q) return SKY_LOCATIONS;
    return SKY_LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.region.toLowerCase().includes(q) ||
        loc.kind.toLowerCase().includes(q)
    );
  }, [locationSearch]);

  const handleUseMyGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('denied');
      return;
    }
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));
        const gpsLoc: SkyLocation = {
          id: 'custom-gps',
          name: 'My Current Sky',
          region: `${formatCoord(lat, 'N', 'S')}, ${formatCoord(lon, 'E', 'W')}`,
          lat,
          lon,
          bortleEstimate: 5,
          kind: 'gps',
        };
        persistLocation(gpsLoc);
        const newOffset = getLocationUtcOffsetHours(lon);
        const nowNight = getObservingNightDefaults(new Date(), newOffset);
        setDateStr(nowNight.dateStr);
        setOffsetMinutes(nowNight.offsetMinutes);
        setGeoStatus('active');
        setLocationPickerOpen(false);
      },
      () => {
        setGeoStatus('denied');
      },
      { timeout: 7000 }
    );
  };

  const handleApplyCustomCoords = (e: React.FormEvent) => {
    e.preventDefault();
    const lat = Number(customLat);
    const lon = Number(customLon);
    if (Number.isNaN(lat) || Number.isNaN(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      return;
    }
    const label = customLabel.trim() || 'Custom Observing Site';
    const customLoc: SkyLocation = {
      id: `custom-${lat.toFixed(2)}-${lon.toFixed(2)}`,
      name: label,
      region: `${formatCoord(lat, 'N', 'S')}, ${formatCoord(lon, 'E', 'W')}`,
      lat,
      lon,
      bortleEstimate: 4,
      kind: 'custom',
    };
    persistLocation(customLoc);
    setGeoStatus('idle');
    setLocationPickerOpen(false);
  };

  const handleResetToLiveNow = () => {
    setPlayRate(0);
    const nowNight = getObservingNightDefaults(new Date(), utcOffset);
    setDateStr(nowNight.dateStr);
    setOffsetMinutes(nowNight.offsetMinutes);
  };

  const handleJumpToEvent = (targetDate: Date | null) => {
    if (!targetDate) return;
    setPlayRate(0);
    const mins = Math.round((targetDate.getTime() - schedule.noonStartMs) / 60000 / 5) * 5;
    setOffsetMinutes(Math.max(0, Math.min(1440, mins)));
  };

  const handleJumpToLunarMilestone = (kind: 'new' | 'full') => {
    setPlayRate(0);
    const lunar = getLunarPhaseInfo(scrubbedDate);
    const target = kind === 'new' ? lunar.nextNewMoon : lunar.nextFullMoon;
    setDateStr(toDateInputString(target, utcOffset));
    setOffsetMinutes(660); // Local 23:00 prime night
  };

  // Interactive SVG chart scrubbing (click or pointer drag)
  const scrubFromChartEvent = useCallback((clientX: number) => {
    const svg = chartRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    // Chart plot area corresponds to x = 44..696 in 720 viewBox
    const relX = ((clientX - rect.left) / rect.width) * 720;
    const frac = Math.max(0, Math.min(1, (relX - 44) / (696 - 44)));
    const snapped = Math.round((frac * 1440) / 5) * 5;
    setPlayRate(0);
    setOffsetMinutes(snapped);
  }, []);

  // Build SVG polylines for Sun and Moon altitude curves across 24h
  const chartGeometry = useMemo(() => {
    const plotLeft = 44;
    const plotRight = 696;
    const plotTop = 18;
    const plotBottom = 166;
    const plotW = plotRight - plotLeft;
    const plotH = plotBottom - plotTop;

    const xForMin = (min: number) => plotLeft + (min / 1440) * plotW;
    // Map altitude -70°..+85° to plotBottom..plotTop
    const yForAlt = (alt: number) => {
      const clamped = Math.max(-68, Math.min(85, alt));
      const norm = (clamped - -68) / (85 - -68);
      return plotBottom - norm * plotH;
    };

    const sunPoints = schedule.samples
      .map((s) => `${xForMin(s.offsetMinutes).toFixed(1)},${yForAlt(s.sunAltDeg).toFixed(1)}`)
      .join(' ');
    const moonPoints = schedule.samples
      .map((s) => `${xForMin(s.offsetMinutes).toFixed(1)},${yForAlt(s.moonAltDeg).toFixed(1)}`)
      .join(' ');

    // Build contiguous twilight background bands
    const bands: { x1: number; x2: number; stage: SkyDarknessStage }[] = [];
    for (let i = 0; i < schedule.samples.length - 1; i++) {
      const cur = schedule.samples[i];
      const next = schedule.samples[i + 1];
      const x1 = xForMin(cur.offsetMinutes);
      const x2 = xForMin(next.offsetMinutes);
      const last = bands[bands.length - 1];
      if (last && last.stage === cur.stage) {
        last.x2 = x2;
      } else {
        bands.push({ x1, x2, stage: cur.stage });
      }
    }

    return {
      plotLeft,
      plotRight,
      plotTop,
      plotBottom,
      horizonY: yForAlt(0),
      astroY: yForAlt(-18),
      cursorX: xForMin(offsetMinutes),
      cursorSunY: yForAlt(snapshot.sunAltDeg),
      cursorMoonY: yForAlt(snapshot.moonAltDeg),
      sunPoints,
      moonPoints,
      bands,
      xForMin,
    };
  }, [schedule.samples, offsetMinutes, snapshot.sunAltDeg, snapshot.moonAltDeg]);

  const localTimeLabel = formatLocalTime(scrubbedDate, utcOffset);
  const localDateLabel = formatLocalDateShort(scrubbedDate, utcOffset);
  const darkHoursWhole = Math.floor(schedule.darkHours);
  const darkMinsRemainder = Math.round((schedule.darkHours - darkHoursWhole) * 60);

  const visiblePlanetsCount = snapshot.planets.filter(
    (p) => p.visibilityStatus === 'prime' || p.visibilityStatus === 'visible' || p.visibilityStatus === 'low'
  ).length;

  const activeShowersCount = snapshot.meteors.filter(
    (m) => m.status === 'peak' || m.status === 'active'
  ).length;

  return (
    <section
      id="sky-tonight"
      aria-labelledby="sky-tonight-heading"
      className="py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* 1. Breadcrumb & Sibling Live Page Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
            <a href={ROUTES.explore} className="hover:text-white transition-colors">
              Explore
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-slate-200 font-medium">Stargazing &amp; Sky Tonight</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <a
              href={ROUTES.starMap}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-sky-400/50 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span>Star Map</span>
            </a>
            <a
              href={ROUTES.issLive}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-emerald-400/50 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>ISS Live</span>
            </a>
            <a
              href={ROUTES.moonPhase}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-amber-300/50 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
            >
              <Moon className="w-3.5 h-3.5 text-amber-300" />
              <span>Moon Phase</span>
            </a>
          </div>
        </div>

        {/* 2. Page Header + Dynamic Observer Location Control Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <p className="text-xs font-mono text-emerald-400">
              Dynamic Local Ephemeris · Twilight, Planets, Deep Sky &amp; Meteor Showers
            </p>
            <h1
              id="sky-tonight-heading"
              className="font-display font-semibold tracking-tight text-white mt-2 leading-[1.08]"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Stargazing &amp; Sky Tonight
            </h1>
            <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
              Switch your observing location anywhere on Earth and scrub across any date or hour to
              plan tonight’s darkest window, planets, constellations, and meteor showers.
            </p>
          </div>

          {/* Dynamic Location Summary & Action Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleUseMyGps}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-emerald-400/40 bg-emerald-500/12 hover:bg-emerald-500/20 text-emerald-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <LocateFixed className="w-3.5 h-3.5" />
              <span>
                {geoStatus === 'locating'
                  ? 'Locating GPS...'
                  : geoStatus === 'active'
                    ? 'GPS Locked'
                    : geoStatus === 'denied'
                      ? 'GPS Blocked — Pick City'
                      : 'Use My Location'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLocationPickerOpen((prev) => !prev)}
              aria-expanded={locationPickerOpen}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 hover:border-white/35 bg-[#0A1020] text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span className="max-w-[180px] truncate">{location.name}</span>
              <span className="text-slate-400 font-mono text-[11px] hidden sm:inline">
                {formatCoord(location.lat, 'N', 'S')} · {formatUtcOffsetLabel(utcOffset)}
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Location Picker Drawer (City Directory + Dark-Sky Sites + Custom Lat/Lon) */}
        {locationPickerOpen && (
          <div className="rounded-xl border border-sky-400/35 bg-[#090F1E]/96 p-5 space-y-5 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  Choose Observing Location
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Search 25 global cities &amp; dark-sky reserves, lock browser GPS, or enter custom
                  latitude &amp; longitude.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLocationPickerOpen(false)}
                aria-label="Close location picker"
                className="p-1.5 rounded-md border border-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left 8 Cols: Searchable Global Directory */}
              <div className="lg:col-span-8 space-y-3">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    placeholder="Filter cities or dark-sky sites (e.g. Tokyo, Ladakh, Atacama, London, Sydney)..."
                    className="w-full pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 bg-[#050811] border border-white/15 rounded-lg focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-52 overflow-y-auto pr-1">
                  {filteredLocations.map((loc) => {
                    const isSelected = loc.id === location.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => {
                          persistLocation(loc);
                          setGeoStatus('idle');
                          setLocationPickerOpen(false);
                        }}
                        className={`p-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-emerald-400 bg-emerald-500/15 text-white'
                            : 'border-white/10 bg-white/[0.02] hover:border-white/25 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-semibold truncate">{loc.name}</span>
                          <span
                            className={`text-[10px] font-mono shrink-0 ${
                              loc.kind === 'observatory' ? 'text-emerald-400' : 'text-slate-400'
                            }`}
                          >
                            B{loc.bortleEstimate}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {loc.region}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right 4 Cols: Exact Custom Coordinates Form */}
              <form
                onSubmit={handleApplyCustomCoords}
                className="lg:col-span-4 rounded-lg border border-white/10 bg-[#050811]/85 p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-white">Custom Coordinates</div>
                  <div>
                    <label htmlFor="sky-custom-label" className="block text-[11px] text-slate-400 mb-1">
                      Site Name (Optional)
                    </label>
                    <input
                      id="sky-custom-label"
                      type="text"
                      value={customLabel}
                      onChange={(e) => setCustomLabel(e.target.value)}
                      placeholder="e.g. Backyard Terrace"
                      className="w-full px-2.5 py-1.5 text-xs text-white bg-[#0B1222] border border-white/15 rounded focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label htmlFor="sky-custom-lat" className="block text-[11px] text-slate-400 mb-1">
                        Latitude (−90..90)
                      </label>
                      <input
                        id="sky-custom-lat"
                        type="number"
                        step="0.0001"
                        min={-90}
                        max={90}
                        value={customLat}
                        onChange={(e) => setCustomLat(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-mono text-white bg-[#0B1222] border border-white/15 rounded focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label htmlFor="sky-custom-lon" className="block text-[11px] text-slate-400 mb-1">
                        Longitude (−180..180)
                      </label>
                      <input
                        id="sky-custom-lon"
                        type="number"
                        step="0.0001"
                        min={-180}
                        max={180}
                        value={customLon}
                        onChange={(e) => setCustomLon(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs font-mono text-white bg-[#0B1222] border border-white/15 rounded focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 text-xs font-semibold rounded-lg bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors cursor-pointer"
                >
                  Apply Coordinates
                </button>
              </form>
            </div>
          </div>
        )}

        {/* 3. Interactive Date & Time Scrubber + 24-Hour Twilight & Sun/Moon Altitude Chart */}
        <div className="rounded-xl border border-white/15 bg-[#080D1A]/94 overflow-hidden">
          {/* Top Scrubber Control Bar */}
          <div className="px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#060A14] flex flex-wrap items-center justify-between gap-3">
            {/* Date Picker + Day Stepping */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0B1222] overflow-hidden">
                <button
                  type="button"
                  aria-label="Previous night"
                  onClick={() => {
                    setPlayRate(0);
                    setDateStr((d) => addDaysToDateStr(d, -1));
                  }}
                  className="px-2 py-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-white cursor-pointer">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <input
                    type="date"
                    aria-label="Choose observing night date"
                    value={dateStr}
                    onChange={(e) => {
                      if (e.target.value) {
                        setPlayRate(0);
                        setDateStr(e.target.value);
                      }
                    }}
                    className="bg-transparent text-xs font-mono text-white focus:outline-none cursor-pointer [color-scheme:dark]"
                  />
                </label>
                <button
                  type="button"
                  aria-label="Next night"
                  onClick={() => {
                    setPlayRate(0);
                    setDateStr((d) => addDaysToDateStr(d, 1));
                  }}
                  className="px-2 py-1.5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleResetToLiveNow}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/30 rounded-lg bg-white/[0.03] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3 text-emerald-400" />
                <span>Live Now</span>
              </button>

              <button
                type="button"
                onClick={() => handleJumpToLunarMilestone('new')}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/12 hover:border-white/25 rounded-lg bg-white/[0.02] transition-colors cursor-pointer whitespace-nowrap"
              >
                Next New Moon
              </button>

              <button
                type="button"
                onClick={() => handleJumpToLunarMilestone('full')}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white border border-white/12 hover:border-white/25 rounded-lg bg-white/[0.02] transition-colors cursor-pointer whitespace-nowrap"
              >
                Next Full Moon
              </button>
            </div>

            {/* Active Scrubbed Clock & Play/Pause Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="text-right font-mono tabular-nums">
                <span className="text-base sm:text-lg font-semibold text-white">
                  {localTimeLabel}
                </span>
                <span className="text-xs text-slate-400 ml-2">
                  {localDateLabel} · {formatUtcOffsetLabel(utcOffset)}
                </span>
              </div>

              <div className="inline-flex items-center gap-1 p-0.5 rounded-lg border border-white/15 bg-[#0B1222]">
                <button
                  type="button"
                  onClick={() => setPlayRate((r) => (r === 0 ? 1 : r === 1 ? 3 : 0))}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    playRate > 0
                      ? 'bg-emerald-400 text-slate-950 font-semibold'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {playRate > 0 ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{playRate === 0 ? 'Play Night' : playRate === 1 ? '1× Speed' : '3× Speed'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive 24-Hour Twilight & Sun/Moon Altitude Graph */}
          <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-white/10 bg-[#050812]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono">
              <div className="flex flex-wrap items-center gap-3 text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: snapshot.darkness.dotColor }}
                  />
                  <span className={snapshot.darkness.colorClass}>{snapshot.darkness.label}</span>
                </span>
                <span className="text-slate-500">·</span>
                <span>
                  Sun{' '}
                  <span className="text-amber-300 tabular-nums">
                    {snapshot.sunAltDeg >= 0 ? '+' : ''}
                    {snapshot.sunAltDeg.toFixed(1)}°
                  </span>
                </span>
                <span>
                  Moon{' '}
                  <span className="text-sky-300 tabular-nums">
                    {snapshot.moonAltDeg >= 0 ? '+' : ''}
                    {snapshot.moonAltDeg.toFixed(1)}°
                  </span>
                </span>
                <span className="hidden sm:inline text-slate-400">
                  LST {formatRA(snapshot.lstHours)}
                </span>
              </div>
              <span className="text-slate-500 hidden md:inline">
                Click or drag anywhere on the chart to scrub time
              </span>
            </div>

            <svg
              ref={chartRef}
              viewBox="0 0 720 192"
              onPointerDown={(e) => {
                draggingChartRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                scrubFromChartEvent(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingChartRef.current) {
                  scrubFromChartEvent(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingChartRef.current = false;
              }}
              onPointerLeave={() => {
                draggingChartRef.current = false;
              }}
              className="w-full h-auto max-h-[210px] select-none cursor-ew-resize touch-none"
              role="img"
              aria-label="24-hour twilight darkness and Sun and Moon altitude chart"
            >
              {/* Twilight stage vertical background bands */}
              {chartGeometry.bands.map((b, idx) => (
                <rect
                  key={idx}
                  x={b.x1}
                  y={chartGeometry.plotTop}
                  width={Math.max(0.5, b.x2 - b.x1)}
                  height={chartGeometry.plotBottom - chartGeometry.plotTop}
                  fill={stageBandFill(b.stage)}
                />
              ))}

              {/* Plot border */}
              <rect
                x={chartGeometry.plotLeft}
                y={chartGeometry.plotTop}
                width={chartGeometry.plotRight - chartGeometry.plotLeft}
                height={chartGeometry.plotBottom - chartGeometry.plotTop}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />

              {/* Horizon 0° & Astronomical Dark −18° guide lines */}
              <line
                x1={chartGeometry.plotLeft}
                y1={chartGeometry.horizonY}
                x2={chartGeometry.plotRight}
                y2={chartGeometry.horizonY}
                stroke="rgba(255,255,255,0.38)"
                strokeWidth="1"
              />
              <text
                x={chartGeometry.plotLeft - 6}
                y={chartGeometry.horizonY + 3}
                textAnchor="end"
                fill="#94A3B8"
                fontSize="9"
                fontFamily="monospace"
              >
                0°
              </text>

              <line
                x1={chartGeometry.plotLeft}
                y1={chartGeometry.astroY}
                x2={chartGeometry.plotRight}
                y2={chartGeometry.astroY}
                stroke="rgba(52, 211, 153, 0.35)"
                strokeDasharray="3 3"
                strokeWidth="0.9"
              />
              <text
                x={chartGeometry.plotLeft - 6}
                y={chartGeometry.astroY + 3}
                textAnchor="end"
                fill="#34D399"
                fontSize="8.5"
                fontFamily="monospace"
              >
                -18°
              </text>

              {/* Vertical time gridticks every 3 hours (12:00, 15:00, 18:00, 21:00, 00:00, 03:00, 06:00, 09:00, 12:00) */}
              {[0, 180, 360, 540, 720, 900, 1080, 1260, 1440].map((min) => {
                const x = chartGeometry.xForMin(min);
                const hour = ((12 + min / 60) % 24);
                const label = `${String(hour).padStart(2, '0')}:00`;
                return (
                  <g key={min}>
                    <line
                      x1={x}
                      y1={chartGeometry.plotTop}
                      x2={x}
                      y2={chartGeometry.plotBottom}
                      stroke={min === 720 ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.06)'}
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={chartGeometry.plotBottom + 14}
                      textAnchor="middle"
                      fill={min === 720 ? '#E2E8F0' : '#64748B'}
                      fontSize="9"
                      fontFamily="monospace"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {/* Moon Altitude Curve */}
              <polyline
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="1.9"
                strokeLinejoin="round"
                points={chartGeometry.moonPoints}
              />

              {/* Sun Altitude Curve */}
              <polyline
                fill="none"
                stroke="#FBBF24"
                strokeWidth="1.8"
                strokeDasharray="5 3"
                strokeLinejoin="round"
                points={chartGeometry.sunPoints}
              />

              {/* Active Scrubbed Time Cursor */}
              <line
                x1={chartGeometry.cursorX}
                y1={chartGeometry.plotTop - 4}
                x2={chartGeometry.cursorX}
                y2={chartGeometry.plotBottom}
                stroke="#34D399"
                strokeWidth="1.8"
              />
              <circle
                cx={chartGeometry.cursorX}
                cy={chartGeometry.cursorSunY}
                r="4"
                fill="#FBBF24"
                stroke="#06080F"
                strokeWidth="1.2"
              />
              <circle
                cx={chartGeometry.cursorX}
                cy={chartGeometry.cursorMoonY}
                r="4"
                fill="#7DD3FC"
                stroke="#06080F"
                strokeWidth="1.2"
              />
              <rect
                x={Math.max(46, Math.min(646, chartGeometry.cursorX - 24))}
                y={2}
                width="48"
                height="14"
                rx="3"
                fill="#10B981"
              />
              <text
                x={Math.max(70, Math.min(670, chartGeometry.cursorX))}
                y={12}
                textAnchor="middle"
                fill="#020617"
                fontSize="9"
                fontFamily="monospace"
                fontWeight="700"
              >
                {localTimeLabel}
              </text>
            </svg>
          </div>

          {/* Precision Range Scrubber + 1-Click Twilight Event Jumps */}
          <div className="px-4 sm:px-5 py-3.5 space-y-3">
            <div className="flex items-center gap-3">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[11px] font-mono text-slate-400 shrink-0">12:00</span>
              <input
                type="range"
                min={0}
                max={1440}
                step={5}
                value={offsetMinutes}
                onChange={(e) => {
                  setPlayRate(0);
                  setOffsetMinutes(Number(e.target.value));
                }}
                aria-label="Scrub local observing time across the 24-hour night window"
                className="flex-1 h-1.5 accent-emerald-400 bg-white/20 rounded-full cursor-pointer"
              />
              <span className="text-[11px] font-mono text-slate-400 shrink-0">12:00+1d</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { label: 'Sunset', time: schedule.sunset, icon: Sunset },
                  { label: 'Astro Dusk', time: schedule.astroDusk, icon: Sparkles },
                  { label: 'Midnight', time: new Date(schedule.midnightMs), icon: Moon },
                  { label: 'Astro Dawn', time: schedule.astroDawn, icon: Eye },
                  { label: 'Sunrise', time: schedule.sunrise, icon: Sunrise },
                ].map((evt) => {
                  const Icon = evt.icon;
                  return (
                    <button
                      key={evt.label}
                      type="button"
                      disabled={!evt.time}
                      onClick={() => handleJumpToEvent(evt.time)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md border border-white/12 bg-white/[0.03] hover:border-emerald-400/50 hover:text-white text-slate-300 transition-colors cursor-pointer disabled:opacity-40 whitespace-nowrap"
                    >
                      <Icon className="w-3 h-3 text-emerald-400" />
                      <span>{evt.label}</span>
                      <span className="font-mono text-slate-400">
                        {formatLocalTime(evt.time, utcOffset)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-0.5 border-t-2 border-dashed border-amber-400 inline-block" />
                  Sun
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-3 h-0.5 bg-sky-300 inline-block" />
                  Moon
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Stargazing Conditions Score + Tonight's Twilight & Moon Timetable + Compact Sky Radar */}
        <RevealOnScroll distancePx={16}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left 4 Cols: Real-Time Stargazing Quality & Advice */}
            <div className="card-interactive lg:col-span-4 rounded-xl border border-white/15 hover:border-emerald-400/40 bg-[#090D18]/94 p-5 flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-xs font-medium text-slate-300">Stargazing Conditions</span>
                <span className={`text-xs font-mono font-semibold ${snapshot.darkness.colorClass}`}>
                  {snapshot.darkness.label}
                </span>
              </div>

              <div className="py-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl border border-emerald-400/35 bg-emerald-500/10 flex flex-col items-center justify-center shrink-0 font-mono tabular-nums">
                  <span className="text-2xl font-bold text-white leading-none">
                    {snapshot.stargazingScore}
                  </span>
                  <span className="text-[10px] text-emerald-300 mt-0.5">/ 100</span>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-base font-semibold text-white">
                    {snapshot.scoreVerdict}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {snapshot.observingAdvice}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-xs">
              <div>
                <div className="text-[11px] text-slate-400">Moon Phase</div>
                <div className="font-mono text-xs font-semibold text-white mt-0.5 truncate">
                  {snapshot.moonIllumination.toFixed(0)}% {snapshot.moonPhaseName.split(' ')[0]}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Dark Window</div>
                <div className="font-mono tabular-nums text-xs font-semibold text-emerald-300 mt-0.5">
                  {schedule.darkHours > 0.05
                    ? `${darkHoursWhole}h ${String(darkMinsRemainder).padStart(2, '0')}m`
                    : 'No True Dark'}
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Site Sky</div>
                <div className="font-mono tabular-nums text-xs font-semibold text-white mt-0.5">
                  Bortle {location.bortleEstimate}
                </div>
              </div>
            </div>
          </div>

          {/* Middle 4 Cols: Complete Twilight & Lunar Timetable */}
          <div className="card-interactive lg:col-span-4 rounded-xl border border-white/15 hover:border-sky-400/40 bg-[#090D18]/94 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-medium text-slate-300">Tonight’s Sky Schedule</span>
              <span className="text-[11px] font-mono text-slate-400">
                {formatUtcOffsetLabel(utcOffset)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 py-3.5 text-xs">
              {[
                { label: 'Sunset', val: schedule.sunset, accent: 'text-amber-300' },
                { label: 'Sunrise', val: schedule.sunrise, accent: 'text-amber-300' },
                { label: 'Civil Dusk', val: schedule.civilDusk, accent: 'text-orange-300' },
                { label: 'Civil Dawn', val: schedule.civilDawn, accent: 'text-orange-300' },
                { label: 'Nautical Dusk', val: schedule.nauticalDusk, accent: 'text-sky-300' },
                { label: 'Nautical Dawn', val: schedule.nauticalDawn, accent: 'text-sky-300' },
                { label: 'True Dark Starts', val: schedule.astroDusk, accent: 'text-emerald-300' },
                { label: 'True Dark Ends', val: schedule.astroDawn, accent: 'text-emerald-300' },
                { label: 'Moonrise', val: schedule.moonrise, accent: 'text-slate-200' },
                { label: 'Moonset', val: schedule.moonset, accent: 'text-slate-200' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-2 pb-1.5 border-b border-white/[0.06]"
                >
                  <span className="text-slate-400 truncate">{row.label}</span>
                  <span className={`font-mono tabular-nums font-semibold ${row.accent}`}>
                    {formatLocalTime(row.val, utcOffset)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>{visiblePlanetsCount} solar bodies above horizon</span>
              <span>{activeShowersCount} active meteor {activeShowersCount === 1 ? 'shower' : 'showers'}</span>
            </div>
          </div>

          {/* Right 4 Cols: Live Local Horizon Sky Dome Radar */}
          <div className="card-interactive lg:col-span-4 rounded-xl border border-white/15 hover:border-sky-400/40 bg-[#090D18]/94 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-medium text-slate-300">Live Sky Dome Radar</span>
              <a
                href={ROUTES.starMap}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-300 hover:text-sky-200"
              >
                <span>Open Full Star Map</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            <div className="py-2 flex items-center justify-center">
              <svg
                viewBox="0 0 240 240"
                className="w-48 h-48 select-none"
                role="img"
                aria-label="Local sky dome radar showing visible planets, Moon, and brightest stars"
              >
                <defs>
                  <radialGradient id="radar-sky-bg" cx="50%" cy="50%" r="50%">
                    <stop
                      offset="0%"
                      stopColor={snapshot.darkness.stage === 'daylight' ? '#173761' : '#0B162C'}
                    />
                    <stop
                      offset="100%"
                      stopColor={snapshot.darkness.stage === 'daylight' ? '#0F2544' : '#040710'}
                    />
                  </radialGradient>
                </defs>

                {/* Sky dome horizon circle */}
                <circle
                  cx="120"
                  cy="120"
                  r="98"
                  fill="url(#radar-sky-bg)"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="1.2"
                />
                {/* 30° and 60° altitude rings */}
                <circle
                  cx="120"
                  cy="120"
                  r="65"
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeDasharray="2 3"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="33"
                  fill="none"
                  stroke="rgba(255,255,255,0.09)"
                  strokeDasharray="2 3"
                />
                <line x1="22" y1="120" x2="218" y2="120" stroke="rgba(255,255,255,0.08)" />
                <line x1="120" y1="22" x2="120" y2="218" stroke="rgba(255,255,255,0.08)" />

                {/* Cardinal labels (standard sky-chart orientation: E left, W right) */}
                <text x="120" y="15" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  N
                </text>
                <text x="120" y="233" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  S
                </text>
                <text x="11" y="123" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  E
                </text>
                <text x="229" y="123" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                  W
                </text>

                {/* Brightest stars above horizon */}
                {snapshot.brightStars.map((star) => {
                  const r = ((90 - star.altDeg) / 90) * 95;
                  const azRad = (star.azDeg * Math.PI) / 180;
                  const x = 120 - r * Math.sin(azRad);
                  const y = 120 - r * Math.cos(azRad);
                  return (
                    <g key={star.id}>
                      <circle cx={x} cy={y} r="2.2" fill={star.color} fillOpacity="0.9" />
                    </g>
                  );
                })}

                {/* Visible Planets + Moon */}
                {snapshot.planets
                  .filter((p) => p.altDeg > 0)
                  .map((p) => {
                    const r = ((90 - p.altDeg) / 90) * 95;
                    const azRad = (p.azDeg * Math.PI) / 180;
                    const x = 120 - r * Math.sin(azRad);
                    const y = 120 - r * Math.cos(azRad);
                    return (
                      <g key={p.planet.id}>
                        <circle
                          cx={x}
                          cy={y}
                          r={p.planet.id === 'moon' ? 6 : 4.2}
                          fill={p.planet.color}
                          stroke="#040710"
                          strokeWidth="1.2"
                        />
                        <text
                          x={x}
                          y={y - 8}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="8.5"
                          fontFamily="sans-serif"
                          fontWeight="600"
                        >
                          {p.planet.name}
                        </text>
                      </g>
                    );
                  })}

                {/* Sun marker if above horizon */}
                {snapshot.sunAltDeg > 0 && (() => {
                  const r = ((90 - snapshot.sunAltDeg) / 90) * 95;
                  const azRad = (snapshot.sunAzDeg * Math.PI) / 180;
                  const x = 120 - r * Math.sin(azRad);
                  const y = 120 - r * Math.cos(azRad);
                  return (
                    <g>
                      <circle cx={x} cy={y} r="6.5" fill="#FDE047" stroke="#92400E" strokeWidth="1.2" />
                      <text x={x} y={y - 9} textAnchor="middle" fill="#FDE047" fontSize="8.5" fontWeight="700">
                        Sun
                      </text>
                    </g>
                  );
                })()}
              </svg>
            </div>

            <div className="pt-2 border-t border-white/10 text-[11px] text-slate-400 text-center">
              Center = Zenith (90°) · Outer ring = Horizon (0°)
            </div>
          </div>
          </div>
        </RevealOnScroll>

        {/* 5. Tabbed Sky Tonight Observing Guide */}
        <RevealOnScroll delayMs={60} distancePx={16}>
        <div className="rounded-xl border border-white/15 bg-[#080D1A]/94 overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#060A14] flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Sky Tonight observing sections"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  { id: 'planets', label: 'Planets & Moon', count: snapshot.planets.length },
                  {
                    id: 'constellations',
                    label: 'Constellations & Stars',
                    count: snapshot.constellations.filter((c) => c.altDeg > 0).length,
                  },
                  { id: 'deepsky', label: 'Deep-Sky Targets', count: snapshot.deepSky.length },
                  { id: 'meteors', label: 'Meteor Showers', count: snapshot.meteors.length },
                ] as { id: GuideTab; label: string; count: number }[]
              ).map((tab) => {
                const active = guideTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGuideTab(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                        : 'border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {tab.label}{' '}
                    <span className={active ? 'text-slate-900/75' : 'text-slate-400'}>
                      ({tab.count})
                    </span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-mono text-slate-400">
              Showing sky for {location.name} · {localTimeLabel}
            </span>
          </div>

          <div className="p-4 sm:p-5">
            {/* TAB 1: Planets & Moon Tonight */}
            {guideTab === 'planets' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {snapshot.planets.map((item) => {
                  const statusTone =
                    item.visibilityStatus === 'prime'
                      ? 'text-emerald-300'
                      : item.visibilityStatus === 'visible'
                        ? 'text-sky-300'
                        : item.visibilityStatus === 'low'
                          ? 'text-amber-300'
                          : 'text-slate-500';
                  return (
                    <div
                      key={item.planet.id}
                      className="card-interactive rounded-xl border border-white/10 hover:border-emerald-400/45 bg-[#0B1222]/90 p-4 flex flex-col justify-between gap-3.5"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border border-white/15 shrink-0"
                              style={{
                                backgroundColor: `${item.planet.color}22`,
                                color: item.planet.color,
                              }}
                            >
                              {item.planet.symbol}
                            </span>
                            <div>
                              <h3 className="font-display text-base font-semibold text-white">
                                {item.planet.name}
                              </h3>
                              <div className={`text-[11px] font-medium ${statusTone}`}>
                                {item.statusLabel}
                              </div>
                            </div>
                          </div>
                          <span className="text-xs font-mono tabular-nums text-slate-300">
                            Mag {item.planet.mag >= 0 ? '+' : ''}
                            {item.planet.mag.toFixed(1)}
                          </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/10 text-xs font-mono tabular-nums">
                          <div>
                            <div className="text-[10px] font-sans text-slate-400">Altitude</div>
                            <div className="text-white font-semibold mt-0.5">
                              {item.altDeg >= 0 ? '+' : ''}
                              {item.altDeg.toFixed(0)}°
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-sans text-slate-400">Direction</div>
                            <div className="text-white font-semibold mt-0.5">
                              {item.compass} ({Math.round(item.azDeg)}°)
                            </div>
                          </div>
                          <div>
                            <div className="text-[10px] font-sans text-slate-400">Rise / Set</div>
                            <div className="text-slate-200 mt-0.5">
                              {formatLocalTime(item.riseTime, utcOffset)} /{' '}
                              {formatLocalTime(item.setTime, utcOffset)}
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                          {item.planet.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[11px]">
                        <span className="text-slate-300 inline-flex items-center gap-1 truncate">
                          <Telescope className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="truncate">{item.equipment}</span>
                        </span>
                        <a
                          href={`${ROUTES.starMap}?planet=${encodeURIComponent(item.planet.id)}`}
                          className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200 whitespace-nowrap shrink-0"
                        >
                          <span>Star Map</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 2: Constellations & Brightest Stars Right Now */}
            {guideTab === 'constellations' && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-base font-semibold text-white mb-3">
                    Constellations Ranked by Current Elevation
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {snapshot.constellations.map((c) => {
                      const above = c.altDeg > 0;
                      return (
                        <a
                          key={c.id}
                          href={`${ROUTES.starMap}?constellation=${encodeURIComponent(c.id)}`}
                          className="card-interactive group p-4 rounded-xl border border-white/10 hover:border-sky-400/55 bg-[#0B1222]/85 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: c.accentColor }}
                              />
                              <span className="font-display text-sm font-semibold text-white group-hover:text-sky-200 truncate">
                                {c.name}
                              </span>
                              <span className="text-[11px] text-slate-400 truncate">
                                {c.latinSubtitle}
                              </span>
                            </div>
                            <div className="text-xs font-mono tabular-nums mt-1.5 flex items-center gap-2">
                              <span className={above ? 'text-emerald-300' : 'text-slate-500'}>
                                {above ? `Alt +${c.altDeg.toFixed(0)}° · ${c.compass}` : 'Below horizon'}
                              </span>
                              <span className="text-slate-600">·</span>
                              <span className="text-slate-400 font-sans truncate">
                                Lead: {c.brightestStarName}
                              </span>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-300 shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                {snapshot.brightStars.length > 0 && (
                  <div className="pt-5 border-t border-white/10">
                    <h3 className="font-display text-base font-semibold text-white mb-3">
                      Brightest Stars Above Your Horizon Right Now
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {snapshot.brightStars.map((star) => (
                        <a
                          key={star.id}
                          href={`${ROUTES.starMap}?star=${encodeURIComponent(star.id)}`}
                          className="card-interactive group p-3.5 rounded-lg border border-white/10 hover:border-emerald-400/55 bg-white/[0.02]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-emerald-200 truncate">
                              <span
                                className="w-2.5 h-2.5 rounded-full shrink-0"
                                style={{ backgroundColor: star.color }}
                              />
                              {star.name}
                            </span>
                            <span className="text-[11px] font-mono tabular-nums text-slate-400">
                              {star.mag.toFixed(2)}m
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 truncate">
                            {star.constellationName}
                          </div>
                          <div className="text-[11px] font-mono tabular-nums text-emerald-300 mt-1">
                            +{star.altDeg.toFixed(0)}° · {star.compass}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Deep-Sky Observing Targets */}
            {guideTab === 'deepsky' && (
              <div>
                {snapshot.deepSky.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {snapshot.deepSky.map((item) => (
                      <a
                        key={item.dso.id}
                        href={`${ROUTES.starMap}?dso=${encodeURIComponent(item.dso.id)}`}
                        className="card-interactive group rounded-xl border border-white/10 hover:border-violet-400/60 bg-[#0B1222]/90 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-semibold text-violet-300">
                              {item.dso.catalogId}
                            </span>
                            <span className="font-mono tabular-nums text-emerald-300">
                              +{item.altDeg.toFixed(0)}° {item.compass}
                            </span>
                          </div>
                          <h3 className="font-display text-base font-semibold text-white group-hover:text-violet-200 mt-1">
                            {item.dso.name}
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            {item.dso.kindLabel} in {item.dso.constellation} · {item.dso.distanceLabel} · Mag {item.dso.mag.toFixed(1)}
                          </p>
                          <p className="text-xs text-slate-300 mt-2.5 leading-relaxed line-clamp-2">
                            {item.dso.summary}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">{item.equipment}</span>
                          <span className="inline-flex items-center gap-1 text-violet-300 font-medium">
                            <span>Fly to Target</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="py-10 text-center text-sm text-slate-400">
                    No catalog deep-sky objects are currently above 10° elevation. Scrub to another
                    hour of the night to inspect rising Messier targets.
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: Meteor Showers Calendar & Radiant Tracker */}
            {guideTab === 'meteors' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {snapshot.meteors.map((item) => {
                  const statusColor =
                    item.status === 'peak'
                      ? 'text-emerald-300'
                      : item.status === 'active'
                        ? 'text-sky-300'
                        : 'text-slate-400';
                  const peakText =
                    item.daysFromPeak === 0
                      ? 'Peaking Tonight'
                      : item.daysFromPeak > 0
                        ? `Peak in ${item.daysFromPeak}d`
                        : `Peaked ${Math.abs(item.daysFromPeak)}d ago`;

                  return (
                    <div
                      key={item.shower.id}
                      className={`card-interactive rounded-xl border p-4 flex flex-col justify-between gap-3 ${
                        item.status === 'peak'
                          ? 'border-emerald-400/45 hover:border-emerald-300/75 bg-emerald-500/[0.06]'
                          : item.status === 'active'
                            ? 'border-sky-400/35 hover:border-sky-300/70 bg-sky-500/[0.05]'
                            : 'border-white/10 hover:border-white/25 bg-[#0B1222]/85'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-base font-semibold text-white">
                              {item.shower.name}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5">
                              Parent: {item.shower.parentBody} · Radiant in {item.shower.constellation}
                            </p>
                          </div>
                          <div className={`text-xs font-mono font-semibold text-right shrink-0 ${statusColor}`}>
                            <div>{item.status === 'peak' ? '● Peak' : item.status === 'active' ? '● Active' : 'Upcoming'}</div>
                            <div className="text-[10px] text-slate-400 font-normal mt-0.5">
                              {peakText}
                            </div>
                          </div>
                        </div>

                        <p className="text-xs text-slate-300 mt-2.5 leading-relaxed">
                          {item.shower.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2 text-xs font-mono tabular-nums">
                        <div>
                          <div className="text-[10px] font-sans text-slate-400">Peak Rate</div>
                          <div className="text-white font-semibold mt-0.5">
                            {item.shower.zhr}/hr
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-sans text-slate-400">Speed</div>
                          <div className="text-white font-semibold mt-0.5">
                            {item.shower.velocityKms} km/s
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-sans text-slate-400">Radiant Now</div>
                          <div
                            className={`font-semibold mt-0.5 ${
                              item.radiantAltDeg > 0 ? 'text-emerald-300' : 'text-slate-500'
                            }`}
                          >
                            {item.radiantAltDeg > 0
                              ? `+${item.radiantAltDeg.toFixed(0)}° ${item.radiantCompass}`
                              : 'Below'}
                          </div>
                        </div>
                        <div>
                          <div className="text-[10px] font-sans text-slate-400">Moon Glare</div>
                          <div
                            className={`font-semibold mt-0.5 ${
                              item.moonInterference === 'Low'
                                ? 'text-emerald-300'
                                : item.moonInterference === 'Moderate'
                                  ? 'text-amber-300'
                                  : 'text-rose-300'
                            }`}
                          >
                            {item.moonInterference}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
        </RevealOnScroll>

        {/* 6. Practical Backyard Stargazing Field Checklist */}
        <RevealOnScroll delayMs={80} distancePx={16}>
          <div className="rounded-xl border border-white/10 bg-[#070B15]/90 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Sun className="w-4 h-4 text-emerald-400" />
              <h2 className="font-display text-base font-semibold text-white">
                Quick Stargazing Field Tips for Tonight
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300 leading-relaxed">
              <div className="card-interactive p-3.5 rounded-lg border border-white/10 hover:border-emerald-400/35 bg-white/[0.02]">
                <div className="font-semibold text-white mb-1">1. Adapt Your Eyes (20 Minutes)</div>
                Avoid bright phone screens or switch to dim red light — your pupils expand fully after
                15–25 minutes, revealing up to 10× more faint stars and Milky Way dust lanes.
              </div>
              <div className="card-interactive p-3.5 rounded-lg border border-white/10 hover:border-emerald-400/35 bg-white/[0.02]">
                <div className="font-semibold text-white mb-1">2. Aim High Above 30° Elevation</div>
                Objects near the horizon shine through 3× more turbulent atmosphere. Use the time
                scrubber above to catch planets and Messier targets near their highest meridian transit.
              </div>
              <div className="card-interactive p-3.5 rounded-lg border border-white/10 hover:border-emerald-400/35 bg-white/[0.02]">
                <div className="font-semibold text-white mb-1">3. Pair Binoculars with Star Map</div>
                Standard 7×50 or 10×50 binoculars instantly resolve Jupiter’s four Galilean moons,
                Pleiades, Orion Nebula, Andromeda Galaxy, and lunar crater rims along the terminator.
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
