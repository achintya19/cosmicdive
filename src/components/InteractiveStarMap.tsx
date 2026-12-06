import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Clock,
  Compass,
  Crosshair,
  Eye,
  EyeOff,
  Globe,
  LocateFixed,
  MapPin,
  Moon,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ROUTES } from '../lib/routes';
import { clamp } from '../utils/math';
import {
  azimuthToCompass,
  BACKGROUND_STARS,
  computeLocalSiderealTimeHours,
  computeSolarSystemSkyPositions,
  CONSTELLATIONS,
  DEEP_SKY_OBJECTS,
  domeToHorizontal,
  ECLIPTIC_POINTS,
  equatorialToHorizontal,
  formatDec,
  formatRA,
  horizontalToEquatorial,
  MILKY_WAY_NODES,
  NAMED_STARS,
  OBSERVER_LOCATIONS,
  projectHorizontalToDome,
  type CatalogStar,
  type DeepSkyObject,
  type LiveSkyPlanet,
  type ObserverLocation,
} from '../data/starCatalog';
import type { AnimationSpeedMode } from './SpaceCanvas';

export interface StarMapFocusTarget {
  starId?: string;
  constellationId?: string;
  observerId?: string;
  deepSkyId?: string;
  planetId?: LiveSkyPlanet['id'];
  nonce: number;
}

interface InteractiveStarMapProps {
  speedMode: AnimationSpeedMode;
  onChangeSpeedMode: (mode: AnimationSpeedMode) => void;
  focusTarget?: StarMapFocusTarget | null;
  standalonePage?: boolean;
}

type InspectedTarget =
  | { kind: 'star'; id: string }
  | { kind: 'dso'; id: string }
  | { kind: 'planet'; id: LiveSkyPlanet['id'] };

interface HitTarget {
  target: InspectedTarget;
  label: string;
  sublabel: string;
  raHours: number;
  decDeg: number;
  altDeg: number;
  azDeg: number;
  screenX: number;
  screenY: number;
  hitRadius: number;
  accentColor: string;
}

interface MeteorStreak {
  active: boolean;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  progress: number;
  duration: number;
  nextSpawnTime: number;
}

type TimePlaySpeed = 0 | 0.25 | 1; // 0 = real-time, 0.25 = 15 min/s, 1 = 1 hr/s
type SidePanelTab = 'constellations' | 'objects';

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 5.5;

export function InteractiveStarMap({
  speedMode,
  onChangeSpeedMode,
  focusTarget,
  standalonePage = false,
}: InteractiveStarMapProps) {
  const [observer, setObserver] = useState<ObserverLocation>(OBSERVER_LOCATIONS[0]);
  const [geoStatus, setGeoStatus] = useState<'idle' | 'locating' | 'active' | 'denied'>('idle');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [timeOffsetHours, setTimeOffsetHours] = useState<number>(0);
  const [timePlaySpeed, setTimePlaySpeed] = useState<TimePlaySpeed>(0);

  // Individual constellation visibility state (all enabled initially)
  const [visibleConstellations, setVisibleConstellations] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const c of CONSTELLATIONS) {
      initial[c.id] = true;
    }
    return initial;
  });

  // Sky rendering layers
  const [showMilkyWay, setShowMilkyWay] = useState<boolean>(true);
  const [showDeepSky, setShowDeepSky] = useState<boolean>(true);
  const [showPlanets, setShowPlanets] = useState<boolean>(true);
  const [showLines, setShowLines] = useState<boolean>(true);
  const [showStarLabels, setShowStarLabels] = useState<boolean>(true);
  const [showEquatorialGrid, setShowEquatorialGrid] = useState<boolean>(true);
  const [showHorizonGrid, setShowHorizonGrid] = useState<boolean>(false);
  const [showBelowHorizon, setShowBelowHorizon] = useState<boolean>(false);

  // Side panel & inspection state
  const [sideTab, setSideTab] = useState<SidePanelTab>('constellations');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [selectedTarget, setSelectedTarget] = useState<InspectedTarget>({
    kind: 'star',
    id: 'betelgeuse',
  });
  const [hoveredTarget, setHoveredTarget] = useState<InspectedTarget | null>(null);
  const [hoveredConstellationId, setHoveredConstellationId] = useState<string | null>(null);
  const [zoomDisplay, setZoomDisplay] = useState<number>(1);
  const [isViewMoved, setIsViewMoved] = useState<boolean>(false);

  // DOM & imperative animation refs (zero React re-renders during smooth 60fps pan/zoom/animation!)
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorHudRef = useRef<HTMLDivElement | null>(null);
  const hitTargetsRef = useRef<HitTarget[]>([]);
  const pointerPosRef = useRef<{ x: number; y: number; inside: boolean }>({
    x: 0,
    y: 0,
    inside: false,
  });

  // Smooth spring-damped camera state
  const cameraRef = useRef({
    zoom: 1,
    targetZoom: 1,
    panX: 0,
    targetPanX: 0,
    panY: 0,
    targetPanY: 0,
    velX: 0,
    velY: 0,
    lastReportedZoom: 1,
    lastReportedMoved: false,
  });

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    lastTime: 0,
    originPanX: 0,
    originPanY: 0,
  });

  // Mutable live time offset for silky 60fps time-lapse sky rotation
  const liveTimeOffsetRef = useRef<number>(0);
  const timePlaySpeedRef = useRef<TimePlaySpeed>(0);
  const lastUiTimeSyncRef = useRef<number>(0);

  useEffect(() => {
    liveTimeOffsetRef.current = timeOffsetHours;
  }, [timeOffsetHours]);

  useEffect(() => {
    timePlaySpeedRef.current = timePlaySpeed;
  }, [timePlaySpeed]);

  // Real-time 1 Hz clock tick when not in time-lapse mode
  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const effectiveDate = useMemo(
    () => new Date(nowMs + timeOffsetHours * 3600_000),
    [nowMs, timeOffsetHours]
  );

  const lstHours = useMemo(
    () => computeLocalSiderealTimeHours(effectiveDate, observer.lon),
    [effectiveDate, observer.lon]
  );

  const livePlanets = useMemo(
    () => computeSolarSystemSkyPositions(effectiveDate),
    [effectiveDate]
  );

  const starById = useMemo(() => {
    const map = new Map<string, CatalogStar>();
    for (const s of NAMED_STARS) map.set(s.id, s);
    return map;
  }, []);

  const dsoById = useMemo(() => {
    const map = new Map<string, DeepSkyObject>();
    for (const d of DEEP_SKY_OBJECTS) map.set(d.id, d);
    return map;
  }, []);

  const planetById = useMemo(() => {
    const map = new Map<LiveSkyPlanet['id'], LiveSkyPlanet>();
    for (const p of livePlanets) map.set(p.id, p);
    return map;
  }, [livePlanets]);

  // Smoothly fly camera to center any equatorial coordinate on the sky dome
  const flyToEquatorial = useCallback(
    (raHours: number, decDeg: number, desiredZoom = 2.15) => {
      const canvas = canvasRef.current;
      const rect = canvas?.getBoundingClientRect();
      const w = rect?.width ?? 640;
      const h = rect?.height ?? 520;
      const baseRadius = Math.min(w, h) * 0.445;

      const curDate = new Date(Date.now() + liveTimeOffsetRef.current * 3600_000);
      const curLst = computeLocalSiderealTimeHours(curDate, observer.lon);
      const horiz = equatorialToHorizontal(raHours, decDeg, curLst, observer.lat);
      if (horiz.altDeg < 0) {
        setShowBelowHorizon(true);
      }

      const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
      const clampedR = Math.min(proj.r, 1.42);
      const scale = proj.r > 1e-4 ? clampedR / proj.r : 1;
      const z = clamp(desiredZoom, MIN_ZOOM, MAX_ZOOM);
      const radius = baseRadius * z;
      const maxPan = radius * 1.15;

      const cam = cameraRef.current;
      cam.velX = 0;
      cam.velY = 0;
      cam.targetZoom = z;
      cam.targetPanX = clamp(-proj.x * scale * radius, -maxPan, maxPan);
      cam.targetPanY = clamp(-proj.y * scale * radius, -maxPan, maxPan);
    },
    [observer.lat, observer.lon]
  );

  // Sync external focus requests (e.g., from Explore global search)
  useEffect(() => {
    if (!focusTarget) return;
    if (focusTarget.observerId) {
      const foundObs = OBSERVER_LOCATIONS.find((o) => o.id === focusTarget.observerId);
      if (foundObs) {
        setObserver(foundObs);
        setGeoStatus('idle');
      }
    }
    if (focusTarget.deepSkyId) {
      const dso = dsoById.get(focusTarget.deepSkyId);
      if (dso) {
        setShowDeepSky(true);
        setSelectedTarget({ kind: 'dso', id: dso.id });
        setSideTab('objects');
        flyToEquatorial(dso.raHours, dso.decDeg, 2.5);
      }
    }
    if (focusTarget.planetId) {
      const planet = planetById.get(focusTarget.planetId);
      if (planet) {
        setShowPlanets(true);
        setSelectedTarget({ kind: 'planet', id: planet.id });
        setSideTab('objects');
        flyToEquatorial(planet.raHours, planet.decDeg, 2.2);
      }
    }
    if (focusTarget.constellationId) {
      const constId = focusTarget.constellationId;
      const c = CONSTELLATIONS.find((item) => item.id === constId);
      setVisibleConstellations((prev) => ({ ...prev, [constId]: true }));
      const primaryStar = NAMED_STARS.filter((s) => s.constellationId === constId).sort(
        (a, b) => a.mag - b.mag
      )[0];
      if (primaryStar) {
        setSelectedTarget({ kind: 'star', id: primaryStar.id });
      }
      if (c) {
        flyToEquatorial(c.labelRa, c.labelDec, 1.9);
      }
    }
    if (focusTarget.starId) {
      const star = starById.get(focusTarget.starId);
      if (star) {
        setSelectedTarget({ kind: 'star', id: star.id });
        if (star.constellationId !== 'beacon') {
          setVisibleConstellations((prev) => ({ ...prev, [star.constellationId]: true }));
        }
        flyToEquatorial(star.raHours, star.decDeg, 2.35);
      }
    }
  }, [focusTarget, dsoById, planetById, starById, flyToEquatorial]);

  // Read optional URL query parameters (?star=, ?constellation=, ?dso=, ?observer=, ?planet=) on standalone page load
  const urlDeepLinkAppliedRef = useRef<boolean>(false);
  useEffect(() => {
    if (!standalonePage || urlDeepLinkAppliedRef.current || typeof window === 'undefined') return;
    urlDeepLinkAppliedRef.current = true;

    const params = new URLSearchParams(window.location.search);
    const observerParam = params.get('observer');
    const starParam = params.get('star');
    const constellationParam = params.get('constellation');
    const dsoParam = params.get('dso');
    const planetParam = params.get('planet') as LiveSkyPlanet['id'] | null;

    if (observerParam) {
      const foundObs = OBSERVER_LOCATIONS.find((o) => o.id === observerParam);
      if (foundObs) {
        setObserver(foundObs);
        setGeoStatus('idle');
      }
    }
    let flyTimerId: number | null = null;

    if (dsoParam) {
      const dso = dsoById.get(dsoParam);
      if (dso) {
        setShowDeepSky(true);
        setSelectedTarget({ kind: 'dso', id: dso.id });
        setSideTab('objects');
        flyTimerId = window.setTimeout(() => flyToEquatorial(dso.raHours, dso.decDeg, 2.5), 80);
      }
    } else if (planetParam) {
      const planet = planetById.get(planetParam);
      if (planet) {
        setShowPlanets(true);
        setSelectedTarget({ kind: 'planet', id: planet.id });
        setSideTab('objects');
        flyTimerId = window.setTimeout(
          () => flyToEquatorial(planet.raHours, planet.decDeg, 2.2),
          80
        );
      }
    } else if (constellationParam) {
      const c = CONSTELLATIONS.find((item) => item.id === constellationParam);
      if (c) {
        setVisibleConstellations((prev) => ({ ...prev, [c.id]: true }));
        const primaryStar = NAMED_STARS.filter((s) => s.constellationId === c.id).sort(
          (a, b) => a.mag - b.mag
        )[0];
        if (primaryStar) {
          setSelectedTarget({ kind: 'star', id: primaryStar.id });
        }
        flyTimerId = window.setTimeout(() => flyToEquatorial(c.labelRa, c.labelDec, 1.9), 80);
      }
    } else if (starParam) {
      const star = starById.get(starParam);
      if (star) {
        setSelectedTarget({ kind: 'star', id: star.id });
        if (star.constellationId !== 'beacon') {
          setVisibleConstellations((prev) => ({ ...prev, [star.constellationId]: true }));
        }
        flyTimerId = window.setTimeout(
          () => flyToEquatorial(star.raHours, star.decDeg, 2.35),
          80
        );
      }
    }

    return () => {
      if (flyTimerId !== null) window.clearTimeout(flyTimerId);
    };
  }, [standalonePage, dsoById, planetById, starById, flyToEquatorial]);

  // Compute live visibility for constellations
  const constellationMetrics = useMemo(() => {
    return CONSTELLATIONS.map((c) => {
      const stars = NAMED_STARS.filter((s) => s.constellationId === c.id);
      let maxAlt = -90;
      let aboveCount = 0;
      for (const s of stars) {
        const horiz = equatorialToHorizontal(s.raHours, s.decDeg, lstHours, observer.lat);
        if (horiz.altDeg > maxAlt) maxAlt = horiz.altDeg;
        if (horiz.altDeg > 0) aboveCount += 1;
      }
      return {
        constellation: c,
        maxAlt,
        aboveCount,
        totalStars: stars.length,
        isAboveHorizon: maxAlt > 0,
      };
    });
  }, [lstHours, observer.lat]);

  const visibleCount = useMemo(
    () => CONSTELLATIONS.filter((c) => visibleConstellations[c.id]).length,
    [visibleConstellations]
  );

  const aboveHorizonCount = useMemo(
    () => constellationMetrics.filter((m) => m.isAboveHorizon).length,
    [constellationMetrics]
  );

  // Active inspected object details (hover takes precedence over selection)
  const activeInspect = hoveredTarget ?? selectedTarget;

  const inspectedDetails = useMemo(() => {
    if (activeInspect.kind === 'dso') {
      const dso = dsoById.get(activeInspect.id) ?? DEEP_SKY_OBJECTS[0];
      const horiz = equatorialToHorizontal(dso.raHours, dso.decDeg, lstHours, observer.lat);
      return {
        title: `${dso.catalogId} · ${dso.name}`,
        badge: `${dso.kindLabel} · ${dso.constellation}`,
        raHours: dso.raHours,
        decDeg: dso.decDeg,
        altDeg: horiz.altDeg,
        azDeg: horiz.azDeg,
        metaLabel: 'Mag · Size · Dist.',
        metaValue: `${dso.mag.toFixed(1)} · ${dso.angularSizeArcmin}′ · ${dso.distanceLabel}`,
        summary: dso.summary,
        constellationId: null as string | null,
      };
    }

    if (activeInspect.kind === 'planet') {
      const planet = planetById.get(activeInspect.id) ?? livePlanets[0];
      const horiz = equatorialToHorizontal(planet.raHours, planet.decDeg, lstHours, observer.lat);
      return {
        title: `${planet.symbol} ${planet.name}`,
        badge: planet.id === 'sun' ? 'Host Star · Ecliptic' : planet.id === 'moon' ? 'Natural Satellite' : 'Solar System Planet',
        raHours: planet.raHours,
        decDeg: planet.decDeg,
        altDeg: horiz.altDeg,
        azDeg: horiz.azDeg,
        metaLabel: 'Apparent Mag · Dist.',
        metaValue: `${planet.mag.toFixed(1)} · ${planet.distanceLabel}`,
        summary: planet.summary,
        constellationId: null as string | null,
      };
    }

    const star = starById.get(activeInspect.id) ?? NAMED_STARS[0];
    const horiz = equatorialToHorizontal(star.raHours, star.decDeg, lstHours, observer.lat);
    const constName =
      star.constellationId === 'beacon'
        ? 'Navigation Beacon'
        : CONSTELLATIONS.find((c) => c.id === star.constellationId)?.name ?? star.constellationId;

    return {
      title: star.bayer ? `${star.name} (${star.bayer})` : star.name,
      badge: `Star · ${constName}`,
      raHours: star.raHours,
      decDeg: star.decDeg,
      altDeg: horiz.altDeg,
      azDeg: horiz.azDeg,
      metaLabel: 'Mag · Class · Dist.',
      metaValue: `${star.mag.toFixed(2)} · ${star.spectral.split(' ')[0]} · ${star.distanceLy} ly`,
      summary: `${star.name} is a spectral class ${star.spectral} star lying ${star.distanceLy} light-years away in ${constName}.`,
      constellationId: star.constellationId,
    };
  }, [activeInspect, dsoById, planetById, livePlanets, starById, lstHours, observer.lat]);

  // Keep fresh render settings in a ref so the single 60fps rAF loop reads them without tearing down
  const renderSettingsRef = useRef({
    observer,
    visibleConstellations,
    showMilkyWay,
    showDeepSky,
    showPlanets,
    showLines,
    showStarLabels,
    showEquatorialGrid,
    showHorizonGrid,
    showBelowHorizon,
    hoveredConstellationId,
    selectedTarget,
    hoveredTarget,
    inspectedConstellationId: inspectedDetails.constellationId,
    livePlanets,
  });

  useEffect(() => {
    renderSettingsRef.current = {
      observer,
      visibleConstellations,
      showMilkyWay,
      showDeepSky,
      showPlanets,
      showLines,
      showStarLabels,
      showEquatorialGrid,
      showHorizonGrid,
      showBelowHorizon,
      hoveredConstellationId,
      selectedTarget,
      hoveredTarget,
      inspectedConstellationId: inspectedDetails.constellationId,
      livePlanets,
    };
  }, [
    observer,
    visibleConstellations,
    showMilkyWay,
    showDeepSky,
    showPlanets,
    showLines,
    showStarLabels,
    showEquatorialGrid,
    showHorizonGrid,
    showBelowHorizon,
    hoveredConstellationId,
    selectedTarget,
    hoveredTarget,
    inspectedDetails.constellationId,
    livePlanets,
  ]);

  // Cursor-anchored smooth wheel zoom (non-passive so page does not scroll while zooming the sky)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const w = rect.width;
      const h = rect.height;
      const baseRadius = Math.min(w, h) * 0.445;

      const cam = cameraRef.current;
      const oldZoom = cam.targetZoom;
      const zoomFactor = Math.exp(-e.deltaY * 0.00145);
      const nextZoom = clamp(oldZoom * zoomFactor, MIN_ZOOM, MAX_ZOOM);
      const ratio = nextZoom / oldZoom;

      // Anchor zoom smoothly to cursor position
      const oldCx = w * 0.5 + cam.targetPanX;
      const oldCy = h * 0.5 + cam.targetPanY;
      const newPanX = cam.targetPanX - (mx - oldCx) * (ratio - 1);
      const newPanY = cam.targetPanY - (my - oldCy) * (ratio - 1);
      const maxPan = baseRadius * nextZoom * 1.15;

      cam.targetZoom = nextZoom;
      cam.targetPanX = clamp(newPanX, -maxPan, maxPan);
      cam.targetPanY = clamp(newPanY, -maxPan, maxPan);
      cam.velX = 0;
      cam.velY = 0;
    };

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, []);

  // High-DPI 60fps Smooth Planetarium Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastFrameMs = performance.now();

    const meteor: MeteorStreak = {
      active: false,
      startX: 0,
      startY: 0,
      dx: 0,
      dy: 0,
      progress: 0,
      duration: 0.75,
      nextSpawnTime: performance.now() + 5500,
    };

    const drawFrame = (nowPerf: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (nowPerf - lastFrameMs) / 1000));
      lastFrameMs = nowPerf;

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const settings = renderSettingsRef.current;
      const cam = cameraRef.current;
      const baseRadius = Math.min(w, h) * 0.445;

      // Advance live time-lapse sky rotation smoothly at 60fps
      if (timePlaySpeedRef.current > 0) {
        liveTimeOffsetRef.current += dt * timePlaySpeedRef.current;
        if (liveTimeOffsetRef.current > 12) liveTimeOffsetRef.current -= 24;
        if (nowPerf - lastUiTimeSyncRef.current > 240) {
          lastUiTimeSyncRef.current = nowPerf;
          setTimeOffsetHours(Number(liveTimeOffsetRef.current.toFixed(2)));
        }
      }

      // Smooth inertial coasting when not dragging
      if (!dragRef.current.active && (Math.abs(cam.velX) > 0.05 || Math.abs(cam.velY) > 0.05)) {
        const maxPan = baseRadius * cam.targetZoom * 1.15;
        cam.targetPanX = clamp(cam.targetPanX + cam.velX * dt * 60, -maxPan, maxPan);
        cam.targetPanY = clamp(cam.targetPanY + cam.velY * dt * 60, -maxPan, maxPan);
        const friction = Math.pow(0.88, dt * 60);
        cam.velX *= friction;
        cam.velY *= friction;
      }

      // Exponential spring damping for silky zoom & pan interpolation
      const ease = prefersReducedMotion ? 1 : 1 - Math.exp(-dt * 12.5);
      cam.zoom += (cam.targetZoom - cam.zoom) * ease;
      cam.panX += (cam.targetPanX - cam.panX) * ease;
      cam.panY += (cam.targetPanY - cam.panY) * ease;

      // Sync lightweight HUD indicators only when visibly changed
      if (Math.abs(cam.zoom - cam.lastReportedZoom) > 0.04) {
        cam.lastReportedZoom = cam.zoom;
        setZoomDisplay(Number(cam.zoom.toFixed(1)));
      }
      const movedNow =
        Math.abs(cam.zoom - 1) > 0.04 || Math.abs(cam.panX) > 3 || Math.abs(cam.panY) > 3;
      if (movedNow !== cam.lastReportedMoved) {
        cam.lastReportedMoved = movedNow;
        setIsViewMoved(movedNow);
      }

      const radius = baseRadius * cam.zoom;
      const cx = w * 0.5 + cam.panX;
      const cy = h * 0.5 + cam.panY;
      const maxProjectedR = settings.showBelowHorizon ? 1.48 : 1.005;

      // Live Local Sidereal Time at this exact animation frame
      const frameDate = new Date(Date.now() + liveTimeOffsetRef.current * 3600_000);
      const curLst = computeLocalSiderealTimeHours(frameDate, settings.observer.lon);
      const lat = settings.observer.lat;
      const tSec = prefersReducedMotion ? 0 : nowPerf * 0.001;

      // Update live cursor sky coordinate HUD directly via DOM ref (0 React renders!)
      if (cursorHudRef.current && pointerPosRef.current.inside) {
        const nx = (pointerPosRef.current.x - cx) / radius;
        const ny = (pointerPosRef.current.y - cy) / radius;
        const rCursor = Math.hypot(nx, ny);
        if (rCursor <= maxProjectedR) {
          const ch = domeToHorizontal(nx, ny);
          const ceq = horizontalToEquatorial(ch.altDeg, ch.azDeg, curLst, lat);
          cursorHudRef.current.textContent = `RA ${formatRA(ceq.raHours).slice(0, 8)} · Dec ${formatDec(ceq.decDeg)} · Alt ${ch.altDeg.toFixed(0)}° ${azimuthToCompass(ch.azDeg)}`;
          cursorHudRef.current.style.opacity = '1';
        } else {
          cursorHudRef.current.style.opacity = '0';
        }
      } else if (cursorHudRef.current) {
        cursorHudRef.current.style.opacity = '0';
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Deep exterior obsidian frame
      ctx.fillStyle = '#03060E';
      ctx.fillRect(0, 0, w, h);

      // Clip to sky dome aperture
      const clipRadius = settings.showBelowHorizon ? radius * 1.48 : radius;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, clipRadius, 0, Math.PI * 2);
      ctx.clip();

      // 1. High-Detail Atmospheric Night-Sky Dome Gradient (with subtle solar twilight if Sun is near horizon)
      const sunPlanet = settings.livePlanets.find((p) => p.id === 'sun');
      const sunHoriz = sunPlanet
        ? equatorialToHorizontal(sunPlanet.raHours, sunPlanet.decDeg, curLst, lat)
        : null;
      const sunTwilight =
        sunHoriz && sunHoriz.altDeg > -14
          ? clamp((sunHoriz.altDeg + 14) / 26, 0, 0.55)
          : 0;

      const skyGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, clipRadius);
      if (sunTwilight > 0.15) {
        skyGrad.addColorStop(0, '#050C20');
        skyGrad.addColorStop(0.55, '#0A1938');
        skyGrad.addColorStop(0.86, '#132A54');
        skyGrad.addColorStop(1, '#1E3C6B');
      } else {
        skyGrad.addColorStop(0, '#02050E');
        skyGrad.addColorStop(0.48, '#050B1B');
        skyGrad.addColorStop(0.82, '#09152E');
        skyGrad.addColorStop(0.95, '#0E2042');
        skyGrad.addColorStop(1, '#132B52');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle atmospheric directional twilight glow near Sun azimuth when near horizon
      if (sunHoriz && sunTwilight > 0.05) {
        const sp = projectHorizontalToDome(Math.max(0, sunHoriz.altDeg), sunHoriz.azDeg);
        const sx = cx + sp.x * radius;
        const sy = cy + sp.y * radius;
        const twGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, radius * 0.72);
        twGrad.addColorStop(0, `rgba(251, 191, 36, ${(sunTwilight * 0.22).toFixed(3)})`);
        twGrad.addColorStop(0.45, `rgba(56, 189, 248, ${(sunTwilight * 0.11).toFixed(3)})`);
        twGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = twGrad;
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Multi-Layered Milky Way Galactic Band + Golden Core + Great Rift Dark Dust Lanes
      if (settings.showMilkyWay) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (const node of MILKY_WAY_NODES) {
          if (node.isDustRift) continue;
          const horiz = equatorialToHorizontal(node.raHours, node.decDeg, curLst, lat);
          if (!settings.showBelowHorizon && horiz.altDeg < -12) continue;
          const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
          if (proj.r > maxProjectedR + 0.18) continue;

          const gx = cx + proj.x * radius;
          const gy = cy + proj.y * radius;
          const puff = radius * node.radiusScale;
          const belowFade = horiz.altDeg < 0 ? 0.35 : 1;
          const a = node.alpha * belowFade * (1 - sunTwilight * 0.55);

          // Blend cool sapphire-indigo outer arm glow -> warm golden-ivory galactic bulge near Sagittarius
          const rCol = Math.round(115 + node.warmth * 125);
          const gCol = Math.round(158 + node.warmth * 55);
          const bCol = Math.round(236 - node.warmth * 60);

          const gGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, puff);
          gGrad.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${a.toFixed(4)})`);
          gGrad.addColorStop(0.55, `rgba(${rCol}, ${gCol}, ${bCol}, ${(a * 0.38).toFixed(4)})`);
          gGrad.addColorStop(1, `rgba(${rCol}, ${gCol}, ${bCol}, 0)`);
          ctx.fillStyle = gGrad;
          ctx.beginPath();
          ctx.arc(gx, gy, puff, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Subtle dark interstellar dust lane ("Great Rift") carving realistic depth through the Milky Way
        ctx.save();
        for (const node of MILKY_WAY_NODES) {
          if (!node.isDustRift) continue;
          const horiz = equatorialToHorizontal(node.raHours, node.decDeg, curLst, lat);
          if (!settings.showBelowHorizon && horiz.altDeg < -8) continue;
          const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
          if (proj.r > maxProjectedR + 0.12) continue;

          const gx = cx + proj.x * radius;
          const gy = cy + proj.y * radius;
          const puff = radius * node.radiusScale;
          const dGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, puff);
          dGrad.addColorStop(0, `rgba(4, 8, 20, ${node.alpha})`);
          dGrad.addColorStop(1, 'rgba(4, 8, 20, 0)');
          ctx.fillStyle = dGrad;
          ctx.beginPath();
          ctx.arc(gx, gy, puff, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Equatorial RA/Dec Grid
      if (settings.showEquatorialGrid) {
        ctx.save();
        ctx.lineWidth = 0.65;
        const decLines = [-60, -30, 0, 30, 60];
        for (const dec of decLines) {
          ctx.beginPath();
          let penDown = false;
          ctx.strokeStyle =
            dec === 0 ? 'rgba(52, 211, 153, 0.28)' : 'rgba(96, 165, 250, 0.12)';
          ctx.setLineDash(dec === 0 ? [5, 5] : []);
          for (let ra = 0; ra <= 24.2; ra += 0.25) {
            const horiz = equatorialToHorizontal(ra, dec, curLst, lat);
            const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
            if (proj.r > maxProjectedR) {
              penDown = false;
              continue;
            }
            const px = cx + proj.x * radius;
            const py = cy + proj.y * radius;
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.stroke();
        }

        ctx.setLineDash([]);
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.1)';
        for (let ra = 0; ra < 24; ra += 2) {
          ctx.beginPath();
          let penDown = false;
          for (let dec = -80; dec <= 80; dec += 4) {
            const horiz = equatorialToHorizontal(ra, dec, curLst, lat);
            const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
            if (proj.r > maxProjectedR) {
              penDown = false;
              continue;
            }
            const px = cx + proj.x * radius;
            const py = cy + proj.y * radius;
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. Horizon Alt/Az Grid
      if (settings.showHorizonGrid) {
        ctx.save();
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.12)';
        ctx.lineWidth = 0.7;

        for (const altRing of [15, 30, 45, 60, 75]) {
          if (cam.zoom < 1.35 && (altRing === 15 || altRing === 45 || altRing === 75)) continue;
          const rRing = Math.tan(((90 - altRing) * Math.PI) / 360) * radius;
          ctx.beginPath();
          ctx.arc(cx, cy, rRing, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = 'rgba(148, 163, 184, 0.52)';
          ctx.font = '500 9px "Plus Jakarta Sans", "DM Sans", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`${altRing}°`, cx + 14, cy - rRing + 10);
        }

        for (let az = 0; az < 360; az += 45) {
          const rad = (az * Math.PI) / 180;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx - Math.sin(rad) * radius, cy - Math.cos(rad) * radius);
          ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - 5, cy);
        ctx.lineTo(cx + 5, cy);
        ctx.moveTo(cx, cy - 5);
        ctx.lineTo(cx, cy + 5);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Ecliptic Plane Arc (subtle warm amber dashed path where Sun, Moon & Planets travel)
      if (settings.showPlanets) {
        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.25)';
        ctx.lineWidth = 0.9;
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        let penDown = false;
        for (const pt of ECLIPTIC_POINTS) {
          const horiz = equatorialToHorizontal(pt.raHours, pt.decDeg, curLst, lat);
          const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
          if (proj.r > maxProjectedR) {
            penDown = false;
            continue;
          }
          const px = cx + proj.x * radius;
          const py = cy + proj.y * radius;
          if (!penDown) {
            ctx.moveTo(px, py);
            penDown = true;
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // 6. High-Density 1,750 Background Starfield with Subtle Organic Atmospheric Twinkling
      const zoomSqrt = Math.pow(cam.zoom, 0.42);
      for (let i = 0; i < BACKGROUND_STARS.length; i++) {
        const bStar = BACKGROUND_STARS[i];
        // Progressive LOD: reveal faintest magnitude 5.8–6.7 stars smoothly as user zooms in
        if (bStar.mag > 5.75 + (cam.zoom - 1) * 0.55) continue;

        const horiz = equatorialToHorizontal(bStar.raHours, bStar.decDeg, curLst, lat);
        if (!settings.showBelowHorizon && horiz.altDeg < 0) continue;
        const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
        if (proj.r > maxProjectedR) continue;

        const px = cx + proj.x * radius;
        const py = cy + proj.y * radius;
        if (px < -4 || px > w + 4 || py < -4 || py > h + 4) continue;

        const belowFactor = horiz.altDeg < 0 ? 0.26 : 1;
        // Realistic atmospheric scintillation: slightly stronger near horizon where airmass is deeper
        const airmass = horiz.altDeg >= 0 ? clamp((35 - horiz.altDeg) / 35, 0.15, 1) : 0.2;
        const twinkle = prefersReducedMotion
          ? 1
          : 1 + Math.sin(tSec * (2.2 + (i % 5) * 0.55) + bStar.twinklePhase) * 0.14 * airmass;

        const starR = Math.max(0.45, (6.55 - bStar.mag) * 0.36) * zoomSqrt;
        const alpha =
          clamp((6.75 - bStar.mag) * 0.22, 0.14, 0.88) * belowFactor * twinkle;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = bStar.color;
        ctx.beginPath();
        ctx.arc(px, py, starR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 7. Occasional Delicate Shooting Star Streak (poetic deep-sky atmosphere)
      if (!prefersReducedMotion) {
        if (!meteor.active && nowPerf >= meteor.nextSpawnTime) {
          const angle = Math.random() * Math.PI * 2;
          const dist = (0.15 + Math.random() * 0.6) * radius;
          const dir = Math.random() * Math.PI * 2;
          const len = 55 + Math.random() * 85;
          meteor.active = true;
          meteor.startX = cx + Math.cos(angle) * dist;
          meteor.startY = cy + Math.sin(angle) * dist;
          meteor.dx = Math.cos(dir) * len;
          meteor.dy = Math.sin(dir) * len;
          meteor.progress = 0;
          meteor.duration = 0.55 + Math.random() * 0.45;
        }
        if (meteor.active) {
          meteor.progress += dt / meteor.duration;
          if (meteor.progress >= 1) {
            meteor.active = false;
            meteor.nextSpawnTime = nowPerf + 8500 + Math.random() * 9000;
          } else {
            const headP = meteor.progress;
            const tailP = Math.max(0, meteor.progress - 0.32);
            const hx = meteor.startX + meteor.dx * headP;
            const hy = meteor.startY + meteor.dy * headP;
            const tx = meteor.startX + meteor.dx * tailP;
            const ty = meteor.startY + meteor.dy * tailP;
            const fade = Math.sin(meteor.progress * Math.PI);
            const mGrad = ctx.createLinearGradient(tx, ty, hx, hy);
            mGrad.addColorStop(0, 'rgba(186, 230, 253, 0)');
            mGrad.addColorStop(0.7, `rgba(186, 230, 253, ${(fade * 0.55).toFixed(3)})`);
            mGrad.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`);
            ctx.save();
            ctx.strokeStyle = mGrad;
            ctx.lineWidth = 1.4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(hx, hy);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Collect interactive hit-testable targets for this frame
      const frameHits: HitTarget[] = [];

      // 8. Messier / NGC Deep-Sky Objects (Galaxies, Nebulae, Clusters, Remnants)
      if (settings.showDeepSky) {
        for (const dso of DEEP_SKY_OBJECTS) {
          const horiz = equatorialToHorizontal(dso.raHours, dso.decDeg, curLst, lat);
          if (!settings.showBelowHorizon && horiz.altDeg < 0) continue;
          const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
          if (proj.r > maxProjectedR) continue;

          const px = cx + proj.x * radius;
          const py = cy + proj.y * radius;
          if (px < -30 || px > w + 30 || py < -30 || py > h + 30) continue;

          const isSelected =
            (settings.selectedTarget.kind === 'dso' && settings.selectedTarget.id === dso.id) ||
            (settings.hoveredTarget?.kind === 'dso' && settings.hoveredTarget.id === dso.id);
          const dimFactor = horiz.altDeg < 0 ? 0.32 : 1;
          const visualR = clamp((4.5 + Math.log10(dso.angularSizeArcmin + 3) * 3.4) * Math.pow(cam.zoom, 0.55), 5, 26);

          ctx.save();
          ctx.globalAlpha = dimFactor;
          ctx.translate(px, py);

          if (dso.kind === 'galaxy') {
            ctx.rotate(((dso.tiltDeg ?? 35) * Math.PI) / 180);
            ctx.scale(1.65, 0.72);
            const gGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, visualR * 1.45);
            gGlow.addColorStop(0, `${dso.color}E0`);
            gGlow.addColorStop(0.32, `${dso.color}55`);
            gGlow.addColorStop(1, `${dso.color}00`);
            ctx.fillStyle = gGlow;
            ctx.beginPath();
            ctx.arc(0, 0, visualR * 1.45, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = isSelected ? '#34D399' : `${dso.color}99`;
            ctx.lineWidth = isSelected ? 1.3 : 0.85;
            ctx.beginPath();
            ctx.arc(0, 0, visualR * 0.78, 0, Math.PI * 2);
            ctx.stroke();
          } else if (dso.kind === 'nebula' || dso.kind === 'remnant') {
            const nGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, visualR * 1.65);
            nGlow.addColorStop(0, `${dso.color}B8`);
            nGlow.addColorStop(0.45, `${dso.color}42`);
            nGlow.addColorStop(1, `${dso.color}00`);
            ctx.fillStyle = nGlow;
            ctx.beginPath();
            ctx.arc(0, 0, visualR * 1.65, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = isSelected ? '#34D399' : `${dso.color}AA`;
            ctx.lineWidth = isSelected ? 1.3 : 0.8;
            ctx.strokeRect(-visualR * 0.55, -visualR * 0.55, visualR * 1.1, visualR * 1.1);
          } else {
            // Open or Globular Cluster: delicate glowing halo + fine star-swarm stippling
            const cGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, visualR * 1.35);
            cGlow.addColorStop(0, `${dso.color}99`);
            cGlow.addColorStop(0.55, `${dso.color}28`);
            cGlow.addColorStop(1, `${dso.color}00`);
            ctx.fillStyle = cGlow;
            ctx.beginPath();
            ctx.arc(0, 0, visualR * 1.35, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = isSelected ? '#34D399' : `${dso.color}A0`;
            ctx.lineWidth = isSelected ? 1.3 : 0.85;
            ctx.setLineDash([2, 2.5]);
            ctx.beginPath();
            ctx.arc(0, 0, visualR * 0.78, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            // Micro-star cluster points
            ctx.fillStyle = '#FFFFFF';
            for (let k = 0; k < 7; k++) {
              const ka = k * 2.399;
              const kr = visualR * 0.45 * ((k + 1) / 7);
              ctx.beginPath();
              ctx.arc(Math.cos(ka) * kr, Math.sin(ka) * kr, 0.85, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();

          if (isSelected) {
            ctx.save();
            ctx.strokeStyle = '#34D399';
            ctx.lineWidth = 1.35;
            ctx.beginPath();
            ctx.arc(px, py, visualR + 5, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Smart LOD Deep-Sky Labels
          if (settings.showStarLabels && (dso.mag <= 4.2 || cam.zoom >= 1.55 || isSelected)) {
            ctx.save();
            ctx.font = isSelected
              ? '600 10.5px "Plus Jakarta Sans", "DM Sans", sans-serif'
              : '500 9px "Plus Jakarta Sans", "DM Sans", sans-serif';
            ctx.textAlign = 'left';
            ctx.fillStyle = isSelected ? '#6EE7B7' : `${dso.color}CC`;
            ctx.globalAlpha = dimFactor * (isSelected ? 1 : 0.85);
            ctx.fillText(
              cam.zoom >= 1.9 || isSelected ? `${dso.catalogId} ${dso.name}` : dso.catalogId,
              px + visualR + 5,
              py + 3
            );
            ctx.restore();
          }

          frameHits.push({
            target: { kind: 'dso', id: dso.id },
            label: `${dso.catalogId} · ${dso.name}`,
            sublabel: `${dso.kindLabel} · Mag ${dso.mag.toFixed(1)} · ${dso.distanceLabel}`,
            raHours: dso.raHours,
            decDeg: dso.decDeg,
            altDeg: horiz.altDeg,
            azDeg: horiz.azDeg,
            screenX: px,
            screenY: py,
            hitRadius: Math.max(16, visualR + 6),
            accentColor: dso.color,
          });
        }
      }

      // Project all named stars once for lines, bloom, labels, and hit-testing
      const projectedStarMap = new Map<
        string,
        { star: CatalogStar; altDeg: number; azDeg: number; screenX: number; screenY: number; r: number }
      >();

      for (const star of NAMED_STARS) {
        const horiz = equatorialToHorizontal(star.raHours, star.decDeg, curLst, lat);
        const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
        projectedStarMap.set(star.id, {
          star,
          altDeg: horiz.altDeg,
          azDeg: horiz.azDeg,
          screenX: cx + proj.x * radius,
          screenY: cy + proj.y * radius,
          r: proj.r,
        });
      }

      // 9. Constellation Figures & Clean Labels
      for (const c of CONSTELLATIONS) {
        if (!settings.visibleConstellations[c.id]) continue;
        const isHighlighted =
          settings.hoveredConstellationId === c.id || settings.inspectedConstellationId === c.id;

        if (settings.showLines) {
          ctx.save();
          ctx.strokeStyle = isHighlighted ? c.accentColor : `${c.accentColor}A8`;
          ctx.lineWidth = isHighlighted ? 1.85 : 1.05;
          ctx.lineCap = 'round';
          if (isHighlighted) {
            ctx.shadowColor = c.accentColor;
            ctx.shadowBlur = 10;
          }

          for (const [fromId, toId] of c.lines) {
            const p1 = projectedStarMap.get(fromId);
            const p2 = projectedStarMap.get(toId);
            if (!p1 || !p2) continue;
            if (!settings.showBelowHorizon && p1.altDeg < -2 && p2.altDeg < -2) continue;
            if (p1.r > maxProjectedR && p2.r > maxProjectedR) continue;

            const dimmed = p1.altDeg < 0 || p2.altDeg < 0;
            ctx.globalAlpha = dimmed ? 0.3 : isHighlighted ? 0.96 : 0.66;
            ctx.beginPath();
            ctx.moveTo(p1.screenX, p1.screenY);
            ctx.lineTo(p2.screenX, p2.screenY);
            ctx.stroke();
          }
          ctx.restore();
        }

        const labelHoriz = equatorialToHorizontal(c.labelRa, c.labelDec, curLst, lat);
        if (settings.showBelowHorizon || labelHoriz.altDeg >= 2) {
          const lp = projectHorizontalToDome(labelHoriz.altDeg, labelHoriz.azDeg);
          if (lp.r <= maxProjectedR - 0.04) {
            const lx = cx + lp.x * radius;
            const ly = cy + lp.y * radius;
            if (lx > -40 && lx < w + 40 && ly > -20 && ly < h + 20) {
              ctx.save();
              ctx.font = isHighlighted
                ? '700 11.5px "Plus Jakarta Sans", "DM Sans", sans-serif'
                : '600 9.5px "Plus Jakarta Sans", "DM Sans", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillStyle = isHighlighted ? '#FFFFFF' : c.accentColor;
              ctx.globalAlpha = labelHoriz.altDeg < 0 ? 0.38 : isHighlighted ? 1 : 0.82;
              ctx.fillText(c.name.toUpperCase(), lx, ly - 8);
              ctx.restore();
            }
          }
        }
      }

      // 10. Named Catalog Stars (Optical Airy Disks, Spectral Halo Bloom, Diffraction Spikes & Scintillation)
      for (const p of projectedStarMap.values()) {
        const { star, altDeg, azDeg, screenX, screenY, r } = p;
        if (!settings.showBelowHorizon && altDeg < 0) continue;
        if (r > maxProjectedR) continue;
        if (screenX < -24 || screenX > w + 24 || screenY < -24 || screenY > h + 24) continue;

        const isConstellationEnabled =
          star.constellationId === 'beacon' || settings.visibleConstellations[star.constellationId];
        if (!isConstellationEnabled) continue;

        const isSelected =
          (settings.selectedTarget.kind === 'star' && settings.selectedTarget.id === star.id) ||
          (settings.hoveredTarget?.kind === 'star' && settings.hoveredTarget.id === star.id);

        const dimFactor = altDeg < 0 ? 0.34 : 1;
        const airmass = altDeg >= 0 ? clamp((30 - altDeg) / 30, 0.12, 1) : 0.15;
        const twinkle = prefersReducedMotion
          ? 1
          : 1 + Math.sin(tSec * 3.1 + star.raHours * 1.9 + star.decDeg * 0.2) * 0.09 * airmass;

        const magSize = Math.max(1.65, (4.8 - star.mag) * 0.94) * Math.pow(cam.zoom, 0.32) * twinkle;

        // Soft spectral optical bloom
        const haloR = magSize * (star.mag < 1.2 ? 4.8 : 3.0);
        const halo = ctx.createRadialGradient(screenX, screenY, 0, screenX, screenY, haloR);
        halo.addColorStop(0, `${star.color}D8`);
        halo.addColorStop(0.32, `${star.color}48`);
        halo.addColorStop(1, `${star.color}00`);

        ctx.save();
        ctx.globalAlpha = dimFactor;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(screenX, screenY, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp optical diffraction spikes on bright first-magnitude stars
        if (star.mag < 0.9 && altDeg >= 0) {
          const spikeLen = magSize * 3.4;
          const diagLen = magSize * 1.65;
          ctx.strokeStyle = `${star.color}90`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(screenX - spikeLen, screenY);
          ctx.lineTo(screenX + spikeLen, screenY);
          ctx.moveTo(screenX, screenY - spikeLen);
          ctx.lineTo(screenX, screenY + spikeLen);
          ctx.stroke();

          ctx.strokeStyle = `${star.color}44`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(screenX - diagLen, screenY - diagLen);
          ctx.lineTo(screenX + diagLen, screenY + diagLen);
          ctx.moveTo(screenX - diagLen, screenY + diagLen);
          ctx.lineTo(screenX + diagLen, screenY - diagLen);
          ctx.stroke();
        }

        // Pure white-hot Airy core
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(screenX, screenY, magSize * 0.7, 0, Math.PI * 2);
        ctx.fill();

        // Precision calibrated reticle around selected/hovered star
        if (isSelected) {
          const retR = magSize + 6.5;
          ctx.strokeStyle = '#34D399';
          ctx.lineWidth = 1.35;
          ctx.beginPath();
          ctx.arc(screenX, screenY, retR, 0, Math.PI * 2);
          ctx.stroke();
          // 4 subtle reticle ticks
          ctx.beginPath();
          ctx.moveTo(screenX - retR - 4, screenY);
          ctx.lineTo(screenX - retR + 1, screenY);
          ctx.moveTo(screenX + retR - 1, screenY);
          ctx.lineTo(screenX + retR + 4, screenY);
          ctx.moveTo(screenX, screenY - retR - 4);
          ctx.lineTo(screenX, screenY - retR + 1);
          ctx.moveTo(screenX, screenY + retR - 1);
          ctx.lineTo(screenX, screenY + retR + 4);
          ctx.stroke();
        }

        // Dynamic LOD star names & Bayer tags
        if (settings.showStarLabels && (star.mag <= 1.75 || isSelected || cam.zoom >= 1.5)) {
          ctx.font = isSelected
            ? '600 11px "Plus Jakarta Sans", "DM Sans", sans-serif'
            : '500 9.5px "Plus Jakarta Sans", "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = isSelected ? '#6EE7B7' : 'rgba(226, 232, 240, 0.86)';
          const starText =
            cam.zoom >= 2.4 && star.bayer ? `${star.name} (${star.bayer})` : star.name;
          ctx.fillText(starText, screenX + magSize + 5.5, screenY + 3.5);
        }
        ctx.restore();

        frameHits.push({
          target: { kind: 'star', id: star.id },
          label: star.bayer ? `${star.name} (${star.bayer})` : star.name,
          sublabel: `Mag ${star.mag.toFixed(2)} · Class ${star.spectral.split(' ')[0]} · ${star.distanceLy} ly`,
          raHours: star.raHours,
          decDeg: star.decDeg,
          altDeg,
          azDeg,
          screenX,
          screenY,
          hitRadius: 20,
          accentColor: star.color,
        });
      }

      // 11. Live Solar System Objects (Sun, Moon with Live Phase, Venus, Mars, Jupiter, Saturn with Rings)
      if (settings.showPlanets) {
        for (const planet of settings.livePlanets) {
          const horiz = equatorialToHorizontal(planet.raHours, planet.decDeg, curLst, lat);
          if (!settings.showBelowHorizon && horiz.altDeg < 0) continue;
          const proj = projectHorizontalToDome(horiz.altDeg, horiz.azDeg);
          if (proj.r > maxProjectedR) continue;

          const px = cx + proj.x * radius;
          const py = cy + proj.y * radius;
          if (px < -30 || px > w + 30 || py < -30 || py > h + 30) continue;

          const isSelected =
            (settings.selectedTarget.kind === 'planet' && settings.selectedTarget.id === planet.id) ||
            (settings.hoveredTarget?.kind === 'planet' && settings.hoveredTarget.id === planet.id);
          const dimFactor = horiz.altDeg < 0 ? 0.35 : 1;
          const pRadius =
            planet.id === 'sun'
              ? 7.5
              : planet.id === 'moon'
                ? 6.5
                : planet.id === 'jupiter' || planet.id === 'venus'
                  ? 4.6
                  : 3.9;

          ctx.save();
          ctx.globalAlpha = dimFactor;

          // Planetary optical glow
          const glowR = pRadius * (planet.id === 'sun' ? 4.2 : 3.2);
          const pGlow = ctx.createRadialGradient(px, py, 0, px, py, glowR);
          pGlow.addColorStop(0, `${planet.color}D0`);
          pGlow.addColorStop(0.4, `${planet.color}40`);
          pGlow.addColorStop(1, `${planet.color}00`);
          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(px, py, glowR, 0, Math.PI * 2);
          ctx.fill();

          if (planet.id === 'moon') {
            // Render accurate illuminated lunar phase disk
            ctx.fillStyle = '#1E293B';
            ctx.beginPath();
            ctx.arc(px, py, pRadius, 0, Math.PI * 2);
            ctx.fill();

            const phase = planet.lunarPhase ?? 0.5;
            const illum = (1 - Math.cos(phase * Math.PI * 2)) / 2;
            ctx.fillStyle = '#F8FAFC';
            ctx.beginPath();
            ctx.arc(px, py, pRadius, -Math.PI / 2, Math.PI / 2, phase > 0.5);
            ctx.ellipse(
              px,
              py,
              Math.abs(1 - 2 * illum) * pRadius,
              pRadius,
              0,
              Math.PI / 2,
              -Math.PI / 2,
              illum > 0.5 ? phase > 0.5 : phase <= 0.5
            );
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillStyle = planet.color;
            ctx.beginPath();
            ctx.arc(px, py, pRadius, 0, Math.PI * 2);
            ctx.fill();

            if (planet.ringed) {
              ctx.strokeStyle = '#FDE68A';
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.ellipse(px, py, pRadius * 2.1, pRadius * 0.65, -0.35, 0, Math.PI * 2);
              ctx.stroke();
            }
          }

          if (isSelected) {
            ctx.strokeStyle = '#34D399';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(px, py, pRadius + 6, 0, Math.PI * 2);
            ctx.stroke();
          }

          if (settings.showStarLabels || isSelected) {
            ctx.font = '600 10.5px "Plus Jakarta Sans", "DM Sans", sans-serif';
            ctx.textAlign = 'left';
            ctx.fillStyle = isSelected ? '#6EE7B7' : '#FDE68A';
            ctx.fillText(`${planet.symbol} ${planet.name}`, px + pRadius + 6, py + 3.5);
          }
          ctx.restore();

          frameHits.push({
            target: { kind: 'planet', id: planet.id },
            label: `${planet.symbol} ${planet.name}`,
            sublabel: `Mag ${planet.mag.toFixed(1)} · ${planet.distanceLabel}`,
            raHours: planet.raHours,
            decDeg: planet.decDeg,
            altDeg: horiz.altDeg,
            azDeg: horiz.azDeg,
            screenX: px,
            screenY: py,
            hitRadius: 20,
            accentColor: planet.color,
          });
        }
      }

      hitTargetsRef.current = frameHits;

      // 12. Subtle Floating Optical Callout Next to Hovered Celestial Target
      if (settings.hoveredTarget) {
        const hoveredHit = frameHits.find(
          (ht) =>
            ht.target.kind === settings.hoveredTarget?.kind &&
            ht.target.id === settings.hoveredTarget?.id
        );
        if (hoveredHit) {
          ctx.save();
          const padX = 9;
          const titleFont = '600 11px "Plus Jakarta Sans", "DM Sans", sans-serif';
          const subFont = '500 9.5px "JetBrains Mono", monospace';
          ctx.font = titleFont;
          const titleW = ctx.measureText(hoveredHit.label).width;
          ctx.font = subFont;
          const subW = ctx.measureText(hoveredHit.sublabel).width;
          const boxW = Math.max(titleW, subW) + padX * 2;
          const boxH = 38;
          let bx = hoveredHit.screenX + 14;
          let by = hoveredHit.screenY - boxH - 8;
          if (bx + boxW > w - 12) bx = hoveredHit.screenX - boxW - 14;
          if (by < 12) by = hoveredHit.screenY + 14;

          ctx.fillStyle = 'rgba(5, 9, 19, 0.92)';
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 6);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#F8FAFC';
          ctx.font = titleFont;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(hoveredHit.label, bx + padX, by + 6);

          ctx.fillStyle = '#94A3B8';
          ctx.font = subFont;
          ctx.fillText(hoveredHit.sublabel, bx + padX, by + 21);
          ctx.restore();
        }
      }

      ctx.restore(); // End sky-dome aperture clip

      // 13. Precision Calibrated Horizon Ring, Fine Degree Graduations & Cardinal Compass Bezel
      ctx.save();
      ctx.strokeStyle = 'rgba(52, 211, 153, 0.52)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle outer observatory housing ring
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
      ctx.stroke();

      // Fine azimuth graduations every 5°
      for (let deg = 0; deg < 360; deg += 5) {
        const rad = (deg * Math.PI) / 180;
        const isMajor = deg % 30 === 0;
        const isMid = deg % 10 === 0;
        const inner = isMajor ? radius - 7 : isMid ? radius - 4 : radius - 2;
        ctx.strokeStyle = isMajor ? 'rgba(203, 213, 225, 0.45)' : 'rgba(148, 163, 184, 0.24)';
        ctx.lineWidth = isMajor ? 1.1 : 0.75;
        ctx.beginPath();
        ctx.moveTo(cx - Math.sin(rad) * inner, cy - Math.cos(rad) * inner);
        ctx.lineTo(cx - Math.sin(rad) * radius, cy - Math.cos(rad) * radius);
        ctx.stroke();
      }

      const cardinals = [
        { label: 'N', az: 0, primary: true },
        { label: 'NE', az: 45, primary: false },
        { label: 'E', az: 90, primary: true },
        { label: 'SE', az: 135, primary: false },
        { label: 'S', az: 180, primary: true },
        { label: 'SW', az: 225, primary: false },
        { label: 'W', az: 270, primary: true },
        { label: 'NW', az: 315, primary: false },
      ];
      for (const dir of cardinals) {
        const rad = (dir.az * Math.PI) / 180;
        const lx = cx - Math.sin(rad) * (radius + 17);
        const ly = cy - Math.cos(rad) * (radius + 17);
        ctx.font = dir.primary
          ? '700 12px "Plus Jakarta Sans", "DM Sans", sans-serif'
          : '500 9.5px "Plus Jakarta Sans", "DM Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = dir.label === 'N' ? '#34D399' : dir.primary ? '#F8FAFC' : '#94A3B8';
        ctx.fillText(dir.label, lx, ly);
      }
      ctx.restore();

      rafId = window.requestAnimationFrame(drawFrame);
    };

    rafId = window.requestAnimationFrame(drawFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Hit-testing helper across stars, planets, and Messier deep-sky objects
  const findNearestTarget = (clientX: number, clientY: number): HitTarget | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    let best: HitTarget | null = null;
    let bestDistSq = Infinity;

    for (const ht of hitTargetsRef.current) {
      const dx = ht.screenX - x;
      const dy = ht.screenY - y;
      const dSq = dx * dx + dy * dy;
      if (dSq <= ht.hitRadius * ht.hitRadius && dSq < bestDistSq) {
        bestDistSq = dSq;
        best = ht;
      }
    }
    return best;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const cam = cameraRef.current;
    cam.velX = 0;
    cam.velY = 0;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      lastTime: performance.now(),
      originPanX: cam.targetPanX,
      originPanY: cam.targetPanY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      pointerPosRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        inside: true,
      };
    }

    if (dragRef.current.active) {
      const dxTotal = e.clientX - dragRef.current.startX;
      const dyTotal = e.clientY - dragRef.current.startY;
      if (Math.hypot(dxTotal, dyTotal) > 4) {
        dragRef.current.moved = true;
      }

      const now = performance.now();
      const dtMs = Math.max(8, now - dragRef.current.lastTime);
      const stepX = e.clientX - dragRef.current.lastX;
      const stepY = e.clientY - dragRef.current.lastY;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
      dragRef.current.lastTime = now;

      const rect = canvas?.getBoundingClientRect();
      const baseRadius = Math.min(rect?.width ?? 640, rect?.height ?? 520) * 0.445;
      const cam = cameraRef.current;
      const maxPan = baseRadius * cam.targetZoom * 1.15;

      cam.targetPanX = clamp(dragRef.current.originPanX + dxTotal, -maxPan, maxPan);
      cam.targetPanY = clamp(dragRef.current.originPanY + dyTotal, -maxPan, maxPan);
      cam.velX = (stepX / dtMs) * 14;
      cam.velY = (stepY / dtMs) * 14;
      return;
    }

    const hit = findNearestTarget(e.clientX, e.clientY);
    setHoveredTarget((prev) => {
      if (!hit && !prev) return prev;
      if (hit && prev && hit.target.kind === prev.kind && hit.target.id === prev.id) return prev;
      return hit ? hit.target : null;
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.moved) {
      const hit = findNearestTarget(e.clientX, e.clientY);
      if (hit) {
        setSelectedTarget(hit.target);
        cameraRef.current.velX = 0;
        cameraRef.current.velY = 0;
      }
    }
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const hit = findNearestTarget(e.clientX, e.clientY);
    if (hit) {
      setSelectedTarget(hit.target);
      flyToEquatorial(hit.raHours, hit.decDeg, Math.max(2.4, cameraRef.current.targetZoom * 1.35));
      return;
    }
    const cam = cameraRef.current;
    if (cam.targetZoom > 2.8) {
      cam.targetZoom = 1;
      cam.targetPanX = 0;
      cam.targetPanY = 0;
      return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    const oldZoom = cam.targetZoom;
    const nextZoom = clamp(oldZoom * 1.65, MIN_ZOOM, MAX_ZOOM);
    const ratio = nextZoom / oldZoom;
    const oldCx = rect.width * 0.5 + cam.targetPanX;
    const oldCy = rect.height * 0.5 + cam.targetPanY;
    const baseRadius = Math.min(rect.width, rect.height) * 0.445;
    const maxPan = baseRadius * nextZoom * 1.15;
    cam.targetZoom = nextZoom;
    cam.targetPanX = clamp(cam.targetPanX - (mx - oldCx) * (ratio - 1), -maxPan, maxPan);
    cam.targetPanY = clamp(cam.targetPanY - (my - oldCy) * (ratio - 1), -maxPan, maxPan);
  };

  const handleZoomButton = (deltaFactor: number) => {
    const cam = cameraRef.current;
    const nextZoom = clamp(cam.targetZoom * deltaFactor, MIN_ZOOM, MAX_ZOOM);
    const ratio = nextZoom / cam.targetZoom;
    cam.targetZoom = nextZoom;
    cam.targetPanX *= ratio;
    cam.targetPanY *= ratio;
    cam.velX = 0;
    cam.velY = 0;
  };

  const handleResetView = () => {
    const cam = cameraRef.current;
    cam.targetZoom = 1;
    cam.targetPanX = 0;
    cam.targetPanY = 0;
    cam.velX = 0;
    cam.velY = 0;
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('denied');
      return;
    }
    setGeoStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setObserver({
          id: 'custom-gps',
          name: 'Local Sky',
          region: `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`,
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        });
        setGeoStatus('active');
      },
      () => {
        setGeoStatus('denied');
      },
      { timeout: 6000 }
    );
  };

  const toggleConstellation = (id: string) => {
    setVisibleConstellations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllConstellations = (value: boolean) => {
    const next: Record<string, boolean> = {};
    for (const c of CONSTELLATIONS) next[c.id] = value;
    setVisibleConstellations(next);
  };

  const showOnlyAboveHorizon = () => {
    const next: Record<string, boolean> = {};
    for (const m of constellationMetrics) {
      next[m.constellation.id] = m.isAboveHorizon;
    }
    setVisibleConstellations(next);
  };

  const focusConstellation = (constellationId: string) => {
    const c = CONSTELLATIONS.find((item) => item.id === constellationId);
    setVisibleConstellations((prev) => ({ ...prev, [constellationId]: true }));
    const stars = NAMED_STARS.filter((s) => s.constellationId === constellationId).sort(
      (a, b) => a.mag - b.mag
    );
    if (stars[0]) {
      setSelectedTarget({ kind: 'star', id: stars[0].id });
    }
    if (c) {
      flyToEquatorial(c.labelRa, c.labelDec, 1.95);
    }
  };

  // Filtered lists for side panel search
  const normalizedSearch = catalogSearch.trim().toLowerCase();

  const filteredConstellations = useMemo(() => {
    if (!normalizedSearch) return constellationMetrics;
    return constellationMetrics.filter(
      ({ constellation }) =>
        constellation.name.toLowerCase().includes(normalizedSearch) ||
        constellation.latinSubtitle.toLowerCase().includes(normalizedSearch) ||
        constellation.season.toLowerCase().includes(normalizedSearch)
    );
  }, [constellationMetrics, normalizedSearch]);

  const filteredDeepSkyAndPlanets = useMemo(() => {
    const planets = livePlanets
      .map((p) => {
        const horiz = equatorialToHorizontal(p.raHours, p.decDeg, lstHours, observer.lat);
        return { kind: 'planet' as const, planet: p, altDeg: horiz.altDeg };
      })
      .filter(
        ({ planet }) =>
          !normalizedSearch ||
          planet.name.toLowerCase().includes(normalizedSearch) ||
          planet.summary.toLowerCase().includes(normalizedSearch) ||
          'planet'.includes(normalizedSearch)
      );

    const dsos = DEEP_SKY_OBJECTS.map((d) => {
      const horiz = equatorialToHorizontal(d.raHours, d.decDeg, lstHours, observer.lat);
      return { kind: 'dso' as const, dso: d, altDeg: horiz.altDeg };
    }).filter(
      ({ dso }) =>
        !normalizedSearch ||
        dso.name.toLowerCase().includes(normalizedSearch) ||
        dso.catalogId.toLowerCase().includes(normalizedSearch) ||
        dso.kindLabel.toLowerCase().includes(normalizedSearch) ||
        dso.constellation.toLowerCase().includes(normalizedSearch)
    );

    return { planets, dsos };
  }, [livePlanets, lstHours, observer.lat, normalizedSearch]);

  const utcFormatted = effectiveDate.toISOString().slice(11, 19) + ' UTC';

  return (
    <section
      id="star-map"
      aria-labelledby="starmap-heading"
      className="pt-8 sm:pt-10 pb-10 sm:pb-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {standalonePage && (
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-white/10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-400">
              <a href={ROUTES.explore} className="hover:text-white transition-colors">
                Explore
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-200 font-medium">Interactive Star Map</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <a
                href={ROUTES.skyTonight}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/[0.08] hover:border-emerald-400/70 text-emerald-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                <span>Sky Tonight</span>
              </a>
              <a
                href={ROUTES.issLive}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-emerald-400/50 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>ISS Live Tracking</span>
              </a>
              <a
                href={ROUTES.moonPhase}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.03] hover:border-emerald-400/50 text-slate-200 hover:text-white transition-colors whitespace-nowrap"
              >
                <Moon className="w-3.5 h-3.5 text-amber-300" />
                <span>Moon Phase Live</span>
              </a>
            </div>
          </div>
        )}

        {/* Top Masthead + Colliding Galaxies Background Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
          <div>
            <p className="text-xs font-mono text-emerald-400/90">
              High-Detail Interactive Planetarium · Milky Way, Deep Sky &amp; Live Ecliptic
            </p>
            {standalonePage ? (
              <h1
                id="starmap-heading"
                className="font-display font-semibold tracking-tight text-white mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Interactive Star Map &amp; Live Cosmic Atlas
              </h1>
            ) : (
              <h2
                id="starmap-heading"
                className="font-display font-semibold tracking-tight text-white mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
              >
                Interactive Star Map &amp; Live Cosmic Atlas
              </h2>
            )}
          </div>

          {/* Colliding Spiral Galaxies Backdrop Controls */}
          <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-300">
              <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
              <span>Colliding Galaxies Backdrop</span>
            </div>
            <div
              role="group"
              aria-label="Colliding spiral galaxies background animation speed"
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-white/15 bg-[#060912]/90"
            >
              {(
                [
                  { id: 'nebula', label: 'Galactic Orbit' },
                  { id: 'warp', label: 'Time-Lapse' },
                  { id: 'calm', label: 'Slow Drift' },
                  { id: 'paused', label: 'Pause' },
                ] as { id: AnimationSpeedMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeSpeedMode(opt.id)}
                  aria-pressed={speedMode === opt.id}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    speedMode === opt.id
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main 12-Column Interactive High-Resolution Star Map Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 8 Columns: High-Resolution Smooth Sky Dome */}
          <div className="lg:col-span-8 rounded-xl border border-white/15 bg-[#080C17]/94 overflow-hidden flex flex-col justify-between">
            {/* Live Celestial Coordinates & Observer Bar */}
            <div className="px-4 py-3 border-b border-white/10 bg-[#060A14] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                <div className="inline-flex items-center gap-1.5 text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <select
                    aria-label="Select observer location"
                    value={observer.id}
                    onChange={(e) => {
                      const found = OBSERVER_LOCATIONS.find((l) => l.id === e.target.value);
                      if (found) {
                        setObserver(found);
                        setGeoStatus('idle');
                      }
                    }}
                    className="bg-[#0B1222] text-slate-100 border border-white/15 rounded px-2 py-1 text-xs focus:outline-none focus:border-emerald-400 cursor-pointer"
                  >
                    {OBSERVER_LOCATIONS.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name} ({loc.lat >= 0 ? `${loc.lat.toFixed(1)}° N` : `${Math.abs(loc.lat).toFixed(1)}° S`})
                      </option>
                    ))}
                    {observer.id === 'custom-gps' && (
                      <option value="custom-gps">Local Sky ({observer.region})</option>
                    )}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleUseMyLocation}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:text-emerald-300 border border-white/15 hover:border-emerald-400/50 rounded transition-colors cursor-pointer whitespace-nowrap"
                >
                  <LocateFixed className="w-3 h-3 text-emerald-400" />
                  <span>
                    {geoStatus === 'locating'
                      ? 'Locating...'
                      : geoStatus === 'active'
                        ? 'GPS Active'
                        : 'My Sky'}
                  </span>
                </button>
              </div>

              {/* Real-Time LST & UTC Readouts */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums">
                <span className="text-slate-300">
                  <span className="text-slate-500 mr-1">LST</span>
                  <span className="text-emerald-300 font-semibold">{formatRA(lstHours)}</span>
                </span>
                <span className="text-slate-400">
                  <Clock className="w-3 h-3 inline mr-1 text-slate-500" />
                  {utcFormatted}
                </span>
              </div>
            </div>

            {/* Interactive 60fps High-DPI Sky Canvas Container */}
            <div
              className={`relative w-full ${
                standalonePage ? 'h-[500px] sm:h-[600px]' : 'h-[460px] sm:h-[550px]'
              } bg-[#03060E] overflow-hidden select-none`}
            >
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onDoubleClick={handleDoubleClick}
                onPointerLeave={() => {
                  dragRef.current.active = false;
                  pointerPosRef.current.inside = false;
                  setHoveredTarget(null);
                }}
                className="w-full h-full block cursor-crosshair active:cursor-grabbing touch-none"
                aria-label="Interactive high-resolution star map showing Milky Way, deep-sky Messier objects, live planets, constellations, and celestial coordinates"
              />

              {/* Top-Left Compact Map Layer Toggles */}
              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 max-w-[82%]">
                {(
                  [
                    { label: 'Milky Way', active: showMilkyWay, toggle: () => setShowMilkyWay((v) => !v) },
                    { label: 'Deep Sky', active: showDeepSky, toggle: () => setShowDeepSky((v) => !v) },
                    { label: 'Planets', active: showPlanets, toggle: () => setShowPlanets((v) => !v) },
                    { label: 'Lines', active: showLines, toggle: () => setShowLines((v) => !v) },
                    { label: 'Labels', active: showStarLabels, toggle: () => setShowStarLabels((v) => !v) },
                    { label: 'RA/Dec', active: showEquatorialGrid, toggle: () => setShowEquatorialGrid((v) => !v) },
                    { label: 'Alt/Az', active: showHorizonGrid, toggle: () => setShowHorizonGrid((v) => !v) },
                    { label: 'Full Sphere', active: showBelowHorizon, toggle: () => setShowBelowHorizon((v) => !v) },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={item.toggle}
                    aria-pressed={item.active}
                    className={`px-2 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                      item.active
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                        : 'bg-[#060A14]/90 border-white/15 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Top-Right Smooth Zoom & Reset Controls */}
              <div className="absolute top-3 right-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => handleZoomButton(1.38)}
                  aria-label="Zoom in star map"
                  className="w-8 h-8 inline-flex items-center justify-center rounded border border-white/15 bg-[#060A14]/92 text-slate-200 hover:text-white hover:border-emerald-400/50 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleZoomButton(1 / 1.38)}
                  aria-label="Zoom out star map"
                  className="w-8 h-8 inline-flex items-center justify-center rounded border border-white/15 bg-[#060A14]/92 text-slate-200 hover:text-white hover:border-emerald-400/50 transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                {isViewMoved && (
                  <button
                    type="button"
                    onClick={handleResetView}
                    aria-label="Reset sky view"
                    className="w-8 h-8 inline-flex items-center justify-center rounded border border-emerald-400/45 bg-[#060A14]/92 text-emerald-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Bottom-Left Controls Hint + Zoom Factor */}
              <div className="absolute bottom-3 left-3 pointer-events-none text-[11px] font-mono tabular-nums text-slate-400 bg-[#050912]/88 px-2.5 py-1 rounded border border-white/10">
                Scroll to zoom · Drag to glide · Double-click to focus · {zoomDisplay.toFixed(1)}×
              </div>

              {/* Bottom-Right Live Cursor Celestial Coordinate Readout (Imperative DOM Ref) */}
              <div
                ref={cursorHudRef}
                style={{ opacity: 0 }}
                className="hidden sm:block absolute bottom-3 right-3 pointer-events-none text-[11px] font-mono tabular-nums text-emerald-300/95 bg-[#050912]/90 px-2.5 py-1 rounded border border-emerald-400/25 transition-opacity duration-150"
              />
            </div>

            {/* Bottom Live Time-Lapse Scrubber & Selected Object Telemetry Strip */}
            <div className="border-t border-white/10 bg-[#060A14] divide-y divide-white/10">
              {/* Smooth Time-Lapse Playback & Sky Time Scrubber */}
              <div className="px-4 py-2.5 flex flex-wrap items-center gap-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => setTimePlaySpeed((prev) => (prev === 0 ? 0.25 : 0))}
                  aria-label={timePlaySpeed > 0 ? 'Pause sky rotation' : 'Play sky time-lapse'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded border transition-colors cursor-pointer whitespace-nowrap ${
                    timePlaySpeed > 0
                      ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                      : 'border-white/15 bg-white/[0.04] text-slate-200 hover:text-white hover:border-emerald-400/50'
                  }`}
                >
                  {timePlaySpeed > 0 ? (
                    <Pause className="w-3 h-3" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                  <span>{timePlaySpeed > 0 ? 'Rotating' : 'Play Sky'}</span>
                </button>

                {timePlaySpeed > 0 && (
                  <button
                    type="button"
                    onClick={() => setTimePlaySpeed((prev) => (prev === 0.25 ? 1 : 0.25))}
                    className="px-2 py-1 text-[11px] font-mono text-emerald-300 border border-emerald-400/35 rounded hover:bg-emerald-500/10 cursor-pointer whitespace-nowrap"
                  >
                    {timePlaySpeed === 0.25 ? '15m/s' : '1h/s'}
                  </button>
                )}

                <span className="text-slate-400 whitespace-nowrap hidden sm:inline">Sky Time</span>
                <input
                  type="range"
                  min={-12}
                  max={12}
                  step={0.1}
                  value={timeOffsetHours}
                  onChange={(e) => {
                    setTimePlaySpeed(0);
                    const nextVal = Number(e.target.value);
                    liveTimeOffsetRef.current = nextVal;
                    setTimeOffsetHours(nextVal);
                  }}
                  aria-label="Scrub celestial sky time by hours"
                  className="flex-1 min-w-[120px] h-1.5 accent-emerald-400 bg-white/15 rounded-full cursor-pointer"
                />
                <span className="font-mono tabular-nums text-slate-200 w-16 text-right">
                  {Math.abs(timeOffsetHours) < 0.05
                    ? 'Live'
                    : `${timeOffsetHours > 0 ? '+' : ''}${timeOffsetHours.toFixed(1)}h`}
                </span>
                {(Math.abs(timeOffsetHours) >= 0.05 || timePlaySpeed > 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      setTimePlaySpeed(0);
                      liveTimeOffsetRef.current = 0;
                      setTimeOffsetHours(0);
                    }}
                    className="px-2 py-0.5 text-[11px] font-medium text-emerald-300 hover:text-white border border-emerald-400/40 rounded cursor-pointer whitespace-nowrap"
                  >
                    Live Now
                  </button>
                )}
              </div>

              {/* Selected Celestial Target Real-Time Telemetry Readout */}
              <div className="px-4 py-3 space-y-2">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-[11px] text-emerald-400/90 flex items-center gap-1 truncate">
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="truncate">{inspectedDetails.badge}</span>
                    </div>
                    <div className="font-display text-sm font-semibold text-white mt-0.5 truncate">
                      {inspectedDetails.title}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-400">Right Ascension</div>
                    <div className="font-mono tabular-nums text-slate-100 font-medium mt-0.5">
                      {formatRA(inspectedDetails.raHours)}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-400">Declination</div>
                    <div className="font-mono tabular-nums text-slate-100 font-medium mt-0.5">
                      {formatDec(inspectedDetails.decDeg)}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-400">Live Alt / Az</div>
                    <div className="font-mono tabular-nums font-medium mt-0.5">
                      <span
                        className={
                          inspectedDetails.altDeg >= 0 ? 'text-emerald-300' : 'text-amber-300'
                        }
                      >
                        {inspectedDetails.altDeg.toFixed(1)}°
                      </span>
                      <span className="text-slate-500 mx-1">/</span>
                      <span className="text-slate-100">
                        {inspectedDetails.azDeg.toFixed(0)}° {azimuthToCompass(inspectedDetails.azDeg)}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-400">{inspectedDetails.metaLabel}</div>
                    <div className="font-mono tabular-nums text-slate-200 mt-0.5 truncate">
                      {inspectedDetails.metaValue}
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{inspectedDetails.summary}</p>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Interactive Sky Navigator (Constellations + Deep Sky & Planets) */}
          <div className="lg:col-span-4 rounded-xl border border-white/15 bg-[#080C17]/94 p-4 flex flex-col justify-between">
            <div className="flex flex-col h-full">
              {/* Panel Header + Mode Switcher */}
              <div className="pb-3 border-b border-white/10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-emerald-400 shrink-0" />
                    <h3 className="font-display text-base font-semibold text-white">
                      Sky Catalog Navigator
                    </h3>
                  </div>
                  <span className="font-mono tabular-nums text-xs text-emerald-300">
                    {aboveHorizonCount}/{CONSTELLATIONS.length} visible
                  </span>
                </div>

                {/* Clean 2-Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Sky catalog tabs"
                  className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-[#050812] border border-white/10"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sideTab === 'constellations'}
                    onClick={() => setSideTab('constellations')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      sideTab === 'constellations'
                        ? 'bg-emerald-400 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Constellations ({CONSTELLATIONS.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={sideTab === 'objects'}
                    onClick={() => setSideTab('objects')}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      sideTab === 'objects'
                        ? 'bg-emerald-400 text-slate-950 font-semibold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Deep Sky &amp; Planets
                  </button>
                </div>

                {/* Quick Filter Input */}
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    type="search"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder={
                      sideTab === 'constellations'
                        ? 'Filter constellations...'
                        : 'Filter Andromeda, M42, Saturn...'
                    }
                    aria-label="Filter sky objects"
                    className="w-full pl-8 pr-7 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 bg-[#050812] border border-white/12 rounded-md focus:outline-none focus:border-emerald-400"
                  />
                  {catalogSearch && (
                    <button
                      type="button"
                      onClick={() => setCatalogSearch('')}
                      aria-label="Clear filter"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {sideTab === 'constellations' && (
                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAllConstellations(true)}
                      className="px-2 py-1 text-[11px] font-medium text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 rounded-md transition-colors cursor-pointer"
                    >
                      Show All ({visibleCount})
                    </button>
                    <button
                      type="button"
                      onClick={showOnlyAboveHorizon}
                      className="px-2 py-1 text-[11px] font-medium text-emerald-300 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/35 rounded-md transition-colors cursor-pointer"
                    >
                      Above Horizon
                    </button>
                    <button
                      type="button"
                      onClick={() => setAllConstellations(false)}
                      className="px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 rounded-md transition-colors cursor-pointer"
                    >
                      Hide All
                    </button>
                  </div>
                )}
              </div>

              {/* Tab 1: Constellations List */}
              {sideTab === 'constellations' && (
                <div className="mt-3 space-y-1.5 overflow-y-auto max-h-[500px] pr-1">
                  {filteredConstellations.map(({ constellation, maxAlt, isAboveHorizon }) => {
                    const isOn = Boolean(visibleConstellations[constellation.id]);
                    const isFocused = inspectedDetails.constellationId === constellation.id;

                    return (
                      <div
                        key={constellation.id}
                        onMouseEnter={() => setHoveredConstellationId(constellation.id)}
                        onMouseLeave={() => setHoveredConstellationId(null)}
                        className={`rounded-lg border px-3 py-2 flex items-center justify-between gap-2 transition-colors ${
                          isFocused
                            ? 'border-emerald-400/55 bg-emerald-500/10'
                            : isOn
                              ? 'border-white/12 bg-white/[0.03] hover:border-white/25'
                              : 'border-white/5 bg-transparent opacity-65 hover:opacity-90'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleConstellation(constellation.id)}
                          aria-pressed={isOn}
                          className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/25"
                            style={{
                              backgroundColor: isOn ? constellation.accentColor : 'transparent',
                            }}
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-display text-sm font-medium text-white truncate">
                                {constellation.name}
                              </span>
                              <span className="text-[11px] text-slate-400 truncate">
                                · {constellation.latinSubtitle}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono tabular-nums mt-0.5 flex items-center gap-2">
                              <span
                                className={
                                  isAboveHorizon ? 'text-emerald-400' : 'text-slate-500'
                                }
                              >
                                {isAboveHorizon
                                  ? `▲ Up · ${maxAlt.toFixed(0)}°`
                                  : `○ Below (${maxAlt.toFixed(0)}°)`}
                              </span>
                              <span className="text-slate-600">·</span>
                              <span className="text-slate-400 truncate">
                                {constellation.hemisphere}
                              </span>
                            </div>
                          </div>
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => focusConstellation(constellation.id)}
                            aria-label={`Fly to ${constellation.name}`}
                            title={`Fly to ${constellation.name}`}
                            className="p-1.5 rounded text-slate-400 hover:text-emerald-300 hover:bg-white/[0.07] transition-colors cursor-pointer"
                          >
                            <Crosshair className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleConstellation(constellation.id)}
                            aria-label={isOn ? `Hide ${constellation.name}` : `Show ${constellation.name}`}
                            className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-white/[0.07] transition-colors cursor-pointer"
                          >
                            {isOn ? (
                              <Eye className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <EyeOff className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Tab 2: Live Planets & Messier Deep-Sky Fly-To List */}
              {sideTab === 'objects' && (
                <div className="mt-3 space-y-4 overflow-y-auto max-h-[500px] pr-1">
                  {/* Live Solar System Bodies */}
                  {filteredDeepSkyAndPlanets.planets.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-amber-300/90 mb-2">
                        <Orbit className="w-3.5 h-3.5" />
                        <span>Live Solar System on Ecliptic</span>
                      </div>
                      <div className="space-y-1.5">
                        {filteredDeepSkyAndPlanets.planets.map(({ planet, altDeg }) => {
                          const isSelected =
                            selectedTarget.kind === 'planet' && selectedTarget.id === planet.id;
                          return (
                            <button
                              key={planet.id}
                              type="button"
                              onClick={() => {
                                setShowPlanets(true);
                                setSelectedTarget({ kind: 'planet', id: planet.id });
                                flyToEquatorial(planet.raHours, planet.decDeg, 2.35);
                              }}
                              className={`w-full rounded-lg border px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-emerald-400/55 bg-emerald-500/10'
                                  : 'border-white/10 bg-white/[0.03] hover:border-amber-300/45'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-sm font-medium text-white flex items-center gap-1.5">
                                  <span style={{ color: planet.color }}>{planet.symbol}</span>
                                  <span>{planet.name}</span>
                                </div>
                                <div className="text-[11px] font-mono tabular-nums text-slate-400 mt-0.5">
                                  <span className={altDeg >= 0 ? 'text-emerald-400' : 'text-slate-500'}>
                                    {altDeg >= 0 ? `▲ ${altDeg.toFixed(0)}°` : `○ ${altDeg.toFixed(0)}°`}
                                  </span>
                                  <span className="mx-1.5 text-slate-600">·</span>
                                  <span>Mag {planet.mag.toFixed(1)}</span>
                                  <span className="mx-1.5 text-slate-600">·</span>
                                  <span>{planet.distanceLabel}</span>
                                </div>
                              </div>
                              <Crosshair className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Messier & NGC Deep-Sky Catalog */}
                  {filteredDeepSkyAndPlanets.dsos.length > 0 && (
                    <div>
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-sky-300/90 mb-2">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Messier &amp; Deep-Sky Treasures ({DEEP_SKY_OBJECTS.length})</span>
                      </div>
                      <div className="space-y-1.5">
                        {filteredDeepSkyAndPlanets.dsos.map(({ dso, altDeg }) => {
                          const isSelected =
                            selectedTarget.kind === 'dso' && selectedTarget.id === dso.id;
                          return (
                            <button
                              key={dso.id}
                              type="button"
                              onClick={() => {
                                setShowDeepSky(true);
                                setSelectedTarget({ kind: 'dso', id: dso.id });
                                flyToEquatorial(dso.raHours, dso.decDeg, 2.65);
                              }}
                              className={`w-full rounded-lg border px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-emerald-400/55 bg-emerald-500/10'
                                  : 'border-white/10 bg-white/[0.03] hover:border-sky-400/45'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: dso.color }}
                                  />
                                  <span className="font-mono text-[11px] text-sky-300 shrink-0">
                                    {dso.catalogId}
                                  </span>
                                  <span className="text-sm font-medium text-white truncate">
                                    {dso.name}
                                  </span>
                                </div>
                                <div className="text-[11px] font-mono tabular-nums text-slate-400 mt-0.5 flex items-center gap-1.5">
                                  <span className={altDeg >= 0 ? 'text-emerald-400' : 'text-slate-500'}>
                                    {altDeg >= 0 ? `▲ ${altDeg.toFixed(0)}°` : `○ ${altDeg.toFixed(0)}°`}
                                  </span>
                                  <span className="text-slate-600">·</span>
                                  <span className="truncate">{dso.kindLabel}</span>
                                  <span className="text-slate-600">·</span>
                                  <span>{dso.distanceLabel}</span>
                                </div>
                              </div>
                              <Crosshair className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
