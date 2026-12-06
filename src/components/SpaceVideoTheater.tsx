import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Film,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react';
import { SPACE_IMAGES } from '../data/spaceData';
import { useDismissibleLayer } from '../hooks/useDismissibleLayer';
import { ResilientImage } from './ResilientImage';

interface CinemaReel {
  id: string;
  title: string;
  category: string;
  durationSec: number;
  resolution: string;
  license: string;
  description: string;
  image: string;
  effect: 'earthrise' | 'nebula' | 'blackhole' | 'launch' | 'jupiter';
}

const CINEMA_REELS: CinemaReel[] = [
  {
    id: 'reel-earthrise',
    title: 'Earthrise Above the Lunar Limb',
    category: 'Lunar Reconnaissance',
    durationSec: 30,
    resolution: '4K Motion',
    license: 'Royalty-Free',
    description:
      'Low-altitude orbital glide across shadowed lunar crater rims as sunlit Earth ascends above the horizon.',
    image: SPACE_IMAGES.apolloEarthrise,
    effect: 'earthrise',
  },
  {
    id: 'reel-nebula',
    title: 'Through the Cosmic Dust Cliffs',
    category: 'Deep-Field Infrared',
    durationSec: 30,
    resolution: '4K Motion',
    license: 'Royalty-Free',
    description:
      'Slow stereoscopic push into star-forming molecular ridges illuminated by newborn ultraviolet stars.',
    image: SPACE_IMAGES.pillarsNebula,
    effect: 'nebula',
  },
  {
    id: 'reel-blackhole',
    title: 'Relativistic Accretion Orbit',
    category: 'Astrophysics',
    durationSec: 30,
    resolution: '4K Motion',
    license: 'Royalty-Free',
    description:
      'Orbital tracking pass following magnetized plasma spiraling around a supermassive photon ring.',
    image: SPACE_IMAGES.blackHole,
    effect: 'blackhole',
  },
  {
    id: 'reel-launch',
    title: 'Night Heavy-Lift Orbital Ascent',
    category: 'Launch Ops',
    durationSec: 30,
    resolution: '4K Motion',
    license: 'Royalty-Free',
    description:
      'Telephoto tracking sequence of methane-oxygen liftoff thrust illuminating coastal clouds.',
    image: SPACE_IMAGES.rocketLaunch,
    effect: 'launch',
  },
  {
    id: 'reel-jupiter',
    title: 'Perijove Pass Over Jovian Storms',
    category: 'Planetary Flyby',
    durationSec: 30,
    resolution: '4K Motion',
    license: 'Royalty-Free',
    description:
      'Close polar flyover revealing swirling ammonia cloud belts and high-latitude vortices.',
    image: SPACE_IMAGES.jupiterStorms,
    effect: 'jupiter',
  },
];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  angle: number;
  orbitRadius: number;
  speed: number;
  hue: string;
}

function formatTimecode(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function SpaceVideoTheater() {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeReelId, setActiveReelId] = useState<string>(CINEMA_REELS[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [currentTime, setCurrentTime] = useState<number>(0);

  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const imgReadyRef = useRef<boolean>(false);
  const timeRef = useRef<number>(0);
  const playingRef = useRef<boolean>(isPlaying);
  const rateRef = useRef<number>(playbackRate);
  const uiSyncRef = useRef<number>(0);

  const closeTheater = useCallback(() => setIsExpanded(false), []);
  const isFullscreenActive = useCallback(() => Boolean(document.fullscreenElement), []);

  useDismissibleLayer({
    enabled: isExpanded,
    onDismiss: closeTheater,
    containerRef,
    ignoreWhen: isFullscreenActive,
  });

  const activeIndex = Math.max(
    0,
    CINEMA_REELS.findIndex((r) => r.id === activeReelId)
  );
  const activeReel = CINEMA_REELS[activeIndex] ?? CINEMA_REELS[0];

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    rateRef.current = playbackRate;
  }, [playbackRate]);

  // Preload active reel image
  useEffect(() => {
    imgReadyRef.current = false;
    timeRef.current = 0;
    setCurrentTime(0);

    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.onload = () => {
      imgRef.current = img;
      imgReadyRef.current = true;
    };
    img.src = activeReel.image;
  }, [activeReel.image]);

  // Real-time motion cinema canvas (runs seamlessly in both minimized corner preview & expanded mode)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsPlaying(false);
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 64; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.018,
        vy: -0.015 - Math.random() * 0.04,
        size: 0.7 + Math.random() * 1.8,
        alpha: 0.25 + Math.random() * 0.65,
        angle: Math.random() * Math.PI * 2,
        orbitRadius: 0.14 + Math.random() * 0.34,
        speed: 0.28 + Math.random() * 0.65,
        hue:
          activeReel.effect === 'launch' || activeReel.effect === 'blackhole'
            ? i % 3 === 0
              ? '#FDE68A'
              : '#F59E0B'
            : i % 3 === 0
              ? '#BFDBFE'
              : '#F8FAFC',
      });
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let rafId = 0;
    let lastNow = performance.now();

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (playingRef.current && !prefersReducedMotion) {
        timeRef.current = (timeRef.current + dt * rateRef.current) % activeReel.durationSec;
        uiSyncRef.current += dt;
        if (uiSyncRef.current >= 0.2) {
          uiSyncRef.current = 0;
          setCurrentTime(timeRef.current);
        }
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const t = timeRef.current;
      const progress = t / activeReel.durationSec;
      const smoothWave = Math.sin(progress * Math.PI * 2);

      ctx.fillStyle = '#04060C';
      ctx.fillRect(0, 0, w, h);

      if (imgReadyRef.current && imgRef.current && w > 0 && h > 0) {
        const img = imgRef.current;
        const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
        const viewAspect = w / Math.max(1, h);

        let baseW = w;
        let baseH = h;
        if (imgAspect > viewAspect) {
          baseH = h;
          baseW = h * imgAspect;
        } else {
          baseW = w;
          baseH = w / imgAspect;
        }

        let zoom = 1.08 + progress * 0.12;
        let panX = smoothWave * 0.028 * w;
        let panY = Math.cos(progress * Math.PI * 2) * 0.018 * h;
        let rotation = 0;

        if (activeReel.effect === 'earthrise') {
          zoom = 1.06 + Math.sin(progress * Math.PI) * 0.12;
          panX = (progress - 0.5) * 0.05 * w;
          panY = (0.5 - progress) * 0.04 * h;
        } else if (activeReel.effect === 'nebula') {
          zoom = 1.05 + progress * 0.18;
          panX = Math.sin(progress * Math.PI * 2) * 0.03 * w;
          panY = -progress * 0.03 * h;
        } else if (activeReel.effect === 'blackhole') {
          zoom = 1.08 + Math.sin(progress * Math.PI) * 0.1;
          rotation = Math.sin(progress * Math.PI * 2) * 0.025;
        } else if (activeReel.effect === 'launch') {
          zoom = 1.16 - progress * 0.1;
          panY = (progress - 0.5) * 0.07 * h;
        } else if (activeReel.effect === 'jupiter') {
          zoom = 1.08 + progress * 0.14;
          panX = -progress * 0.05 * w;
          rotation = -0.02 + progress * 0.04;
        }

        ctx.save();
        ctx.translate(w / 2 + panX, h / 2 + panY);
        ctx.rotate(rotation);
        ctx.drawImage(
          img,
          (-baseW * zoom) / 2,
          (-baseH * zoom) / 2,
          baseW * zoom,
          baseH * zoom
        );
        ctx.restore();
      }

      // Subtle atmospheric particle motion
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const p of particles) {
        const px = ((p.x + t * p.vx) % 1 + 1) % 1;
        const py = ((p.y + t * (p.vy * 0.3)) % 1 + 1) % 1;
        const twinkle = 0.65 + 0.35 * Math.sin(t * (1.8 + p.speed * 2) + p.angle);
        ctx.globalAlpha = p.alpha * twinkle * 0.5;
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.arc(px * w, py * h, p.size * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [activeReel, isExpanded]);

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(event.target.value);
    timeRef.current = val;
    setCurrentTime(val);
  };

  const handleRestart = () => {
    timeRef.current = 0;
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleNextReel = () => {
    const next = CINEMA_REELS[(activeIndex + 1) % CINEMA_REELS.length];
    setActiveReelId(next.id);
    setIsPlaying(true);
  };

  const handleFullscreen = () => {
    if (!stageRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      stageRef.current.requestFullscreen?.().catch(() => {});
    }
  };

  return (
    <aside
      ref={containerRef}
      id="space-cinema"
      aria-label="Space Cinema corner player"
      className={`pointer-events-auto border border-white/15 bg-[#080C17]/94 backdrop-blur-md shadow-2xl transition-all duration-200 ${
        isExpanded
          ? 'w-[330px] sm:w-[385px] max-w-[calc(100vw-1.25rem)] max-h-[72vh] overflow-y-auto rounded-xl'
          : 'w-[54px] sm:w-[68px] md:w-[72px] rounded-2xl overflow-visible card-interactive hover:border-emerald-400/50'
      }`}
    >
      {!isExpanded ? (
        /* Compact Minimized Right-Side Cinema Tile */
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-expanded={false}
          aria-label="Expand Space Cinema player"
          title="Space Cinema"
          className="group relative w-full py-2 sm:py-2.5 px-1 sm:px-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 sm:gap-1.5 text-center hover:bg-white/[0.06] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          {/* Tiny Live Motion Canvas Preview */}
          <span className="relative w-10 h-7 sm:w-12 sm:h-8 rounded-lg overflow-hidden border border-white/20 group-hover:border-emerald-400/60 bg-black block shrink-0 transition-colors">
            <canvas
              ref={canvasRef}
              className="w-full h-full block"
              aria-hidden="true"
            />
            <span className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <Film className="w-3 h-3 text-white/90 drop-shadow" />
            </span>
          </span>

          <span className="text-[9px] sm:text-[9.5px] font-semibold leading-tight text-slate-200 group-hover:text-white tracking-tight">
            Cinema
          </span>

          {/* Left-Side Hover Tooltip */}
          <span
            role="tooltip"
            className="pointer-events-none hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all shadow-xl"
          >
            <span className="block text-xs font-semibold text-white">Space Cinema</span>
            <span className="block text-[10px] font-mono text-slate-300 mt-0.5">
              0{activeIndex + 1}/0{CINEMA_REELS.length} · {activeReel.title}
            </span>
          </span>
        </button>
      ) : (
        /* Expanded Corner Cinema Theater Panel */
        <div className="flex flex-col">
          {/* Header Bar */}
          <div className="px-3.5 py-2.5 border-b border-white/10 bg-[#060912] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Film className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="font-display text-sm font-semibold text-white truncate">
                Space Cinema
              </span>
              <span className="text-[10px] font-mono tabular-nums text-slate-400 shrink-0">
                0{activeIndex + 1} / 0{CINEMA_REELS.length}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Minimize Space Cinema to corner"
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white border border-white/15 hover:border-white/30 rounded transition-colors cursor-pointer"
            >
              <span>Minimize</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Video Motion Stage */}
          <div
            ref={stageRef}
            className="relative w-full h-[180px] sm:h-[200px] bg-black overflow-hidden border-b border-white/10"
          >
            <canvas
              ref={canvasRef}
              onClick={() => setIsPlaying((p) => !p)}
              className="absolute inset-0 w-full h-full block cursor-pointer"
              aria-label={`${activeReel.title} space motion reel`}
            />
            <div className="relative z-10 p-2 flex items-center justify-between gap-2 pointer-events-none">
              <span className="text-[10px] font-mono text-slate-200 bg-black/75 px-2 py-0.5 rounded border border-white/10">
                {activeReel.category} · {activeReel.resolution}
              </span>
              <span className="text-[10px] font-mono text-slate-300 bg-black/75 px-2 py-0.5 rounded border border-white/10">
                {activeReel.license}
              </span>
            </div>
          </div>

          {/* Title, Scrubber & Transport */}
          <div className="p-3 space-y-2.5 border-b border-white/10">
            <div>
              <h3 className="font-display text-sm font-semibold text-white leading-snug">
                {activeReel.title}
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">
                {activeReel.description}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono tabular-nums text-[11px] text-slate-200 w-9">
                {formatTimecode(currentTime)}
              </span>
              <input
                type="range"
                min={0}
                max={activeReel.durationSec}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek video timeline"
                className="flex-1 h-1.5 accent-emerald-400 bg-white/20 rounded-full cursor-pointer"
              />
              <span className="font-mono tabular-nums text-[11px] text-slate-400 w-9 text-right">
                {formatTimecode(activeReel.durationSec)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRestart}
                  aria-label="Restart reel"
                  className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={handleNextReel}
                  aria-label="Next cinema reel"
                  className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center p-0.5 rounded border border-white/15 bg-black/50">
                  {[0.5, 1, 2].map((speed) => (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setPlaybackRate(speed)}
                      className={`px-1.5 py-0.5 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                        playbackRate === speed
                          ? 'bg-white/20 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {speed}×
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen cinema"
                  className="w-7 h-7 inline-flex items-center justify-center rounded-md border border-white/15 text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Compact Corner Reel Playlist */}
          <div className="p-2.5 max-h-[155px] overflow-y-auto space-y-1 bg-[#060912]/80">
            {CINEMA_REELS.map((reel, idx) => {
              const isActive = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => {
                    setActiveReelId(reel.id);
                    setIsPlaying(true);
                  }}
                  className={`w-full text-left p-1.5 rounded-md border transition-colors flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'border-emerald-400/60 bg-emerald-500/10'
                      : 'border-transparent hover:border-white/10 hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="relative w-10 h-7 rounded overflow-hidden shrink-0 border border-white/10 bg-black">
                    <ResilientImage
                      src={reel.image}
                      alt={reel.title}
                      fallbackTitle={reel.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-xs font-medium text-slate-100 truncate">
                      {reel.title}
                    </div>
                    <div className="text-[10px] font-mono tabular-nums text-slate-400">
                      0{idx + 1} · {reel.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
