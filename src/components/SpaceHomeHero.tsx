import { useEffect, useRef } from 'react';
import { ROUTES } from '../lib/routes';
import { createSeededRng } from '../utils/math';

interface CityNode {
  u: number; // Horizontal angle along curved horizon (-0.55 to +0.55)
  v: number; // Depth below horizon (0.04 to 0.92)
  radius: number;
  intensity: number;
  spokes: number;
}

/**
 * High-DPI Canvas rendering Earth's curved night-side horizon from 408 km orbit,
 * featuring atmospheric emerald-gold airglow, deep sapphire ocean curvature,
 * subtle nocturnal cloud wisps, and shimmering golden metropolitan city-light webs.
 */
function EarthNightHorizonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rng = createSeededRng(20261205);

    // Major metropolitan light clusters scattered naturally across the night-side curve
    const clusters: CityNode[] = [
      { u: -0.44, v: 0.36, radius: 34, intensity: 0.95, spokes: 6 },
      { u: -0.34, v: 0.56, radius: 26, intensity: 0.85, spokes: 5 },
      { u: -0.25, v: 0.72, radius: 42, intensity: 1.0, spokes: 7 },
      { u: -0.18, v: 0.44, radius: 22, intensity: 0.72, spokes: 4 },
      { u: -0.1, v: 0.28, radius: 18, intensity: 0.65, spokes: 3 },
      { u: 0.08, v: 0.24, radius: 20, intensity: 0.68, spokes: 4 },
      { u: 0.21, v: 0.52, radius: 36, intensity: 0.95, spokes: 6 },
      { u: 0.31, v: 0.68, radius: 48, intensity: 1.0, spokes: 8 },
      { u: 0.39, v: 0.46, radius: 30, intensity: 0.88, spokes: 5 },
      { u: 0.47, v: 0.64, radius: 32, intensity: 0.82, spokes: 5 },
      { u: -0.39, v: 0.82, radius: 28, intensity: 0.78, spokes: 4 },
      { u: 0.14, v: 0.84, radius: 26, intensity: 0.74, spokes: 5 },
    ];

    // Fine scattered town & highway light filaments
    const lightPoints: { u: number; v: number; size: number; alpha: number; phase: number }[] = [];
    for (const c of clusters) {
      for (let i = 0; i < 42; i++) {
        const angle = rng() * Math.PI * 2;
        const dist = Math.pow(rng(), 1.65) * 0.095;
        lightPoints.push({
          u: c.u + Math.cos(angle) * dist,
          v: Math.max(0.03, Math.min(0.98, c.v + Math.sin(angle) * dist * 1.45)),
          size: 0.7 + rng() * 1.9,
          alpha: (0.35 + rng() * 0.65) * c.intensity,
          phase: rng() * Math.PI * 2,
        });
      }
      // Radiating highway arteries between cities
      for (let s = 0; s < c.spokes; s++) {
        const dir = (s / c.spokes) * Math.PI * 2 + rng() * 0.5;
        const len = 0.04 + rng() * 0.09;
        for (let step = 1; step <= 10; step++) {
          const frac = step / 10;
          const jitter = (rng() - 0.5) * 0.008;
          lightPoints.push({
            u: c.u + Math.cos(dir) * len * frac + jitter,
            v: Math.max(0.03, Math.min(0.98, c.v + Math.sin(dir) * len * frac * 1.3 + jitter)),
            size: 0.65 + (1 - frac) * 1.1,
            alpha: (1 - frac * 0.55) * 0.65 * c.intensity,
            phase: rng() * Math.PI * 2,
          });
        }
      }
    }

    // Subtle upper-sky pinpoint stars
    const skyStars: { x: number; y: number; r: number; color: string; phase: number }[] = [];
    const starColors = ['#FFFFFF', '#DCEBFF', '#93C5FD', '#FEF3C7'];
    for (let i = 0; i < 75; i++) {
      skyStars.push({
        x: rng(),
        y: rng() * 0.6,
        r: 0.6 + rng() * 1.5,
        color: starColors[Math.floor(rng() * starColors.length)],
        phase: rng() * Math.PI * 2,
      });
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = (nowMs: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      const t = prefersReducedMotion ? 0 : nowMs * 0.0005;
      ctx.clearRect(0, 0, w, h);

      // Pinpoint crisp stars in upper space
      for (const s of skyStars) {
        const twinkle = 0.55 + 0.45 * Math.sin(t * 2.4 + s.phase);
        ctx.globalAlpha = twinkle * 0.85;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Geometry of Earth's curved orbital horizon along the lower ~44% of the hero
      const horizonTopY = h * 0.56;
      const earthRadius = Math.max(w * 1.28, h * 2.15);
      const earthCenterX = w * 0.5;
      const earthCenterY = horizonTopY + earthRadius;

      // 1. Upper-atmosphere green-gold airglow + sapphire Rayleigh scattering limb
      const atmoGlow = ctx.createRadialGradient(
        earthCenterX,
        earthCenterY,
        earthRadius - 6,
        earthCenterX,
        earthCenterY,
        earthRadius + 56
      );
      atmoGlow.addColorStop(0, 'rgba(72, 138, 224, 0.72)');
      atmoGlow.addColorStop(0.24, 'rgba(92, 168, 240, 0.32)');
      atmoGlow.addColorStop(0.45, 'rgba(130, 175, 135, 0.22)'); // Authentic orbital airglow band
      atmoGlow.addColorStop(0.7, 'rgba(65, 118, 175, 0.08)');
      atmoGlow.addColorStop(1, 'rgba(6, 10, 20, 0)');
      ctx.fillStyle = atmoGlow;
      ctx.fillRect(0, horizonTopY - 80, w, h - horizonTopY + 80);

      // 2. Clipped Earth Sphere Body
      ctx.save();
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadius, 0, Math.PI * 2);
      ctx.clip();

      // Deep night-side oceanic & atmospheric gradient
      const surfaceGrad = ctx.createRadialGradient(
        earthCenterX,
        earthCenterY - earthRadius * 0.12,
        earthRadius * 0.62,
        earthCenterX,
        earthCenterY,
        earthRadius
      );
      surfaceGrad.addColorStop(0, '#071124');
      surfaceGrad.addColorStop(0.65, '#0F2242');
      surfaceGrad.addColorStop(0.9, '#1F3F6E');
      surfaceGrad.addColorStop(0.97, '#3E6B9E');
      surfaceGrad.addColorStop(1, '#7DB0DF');
      ctx.fillStyle = surfaceGrad;
      ctx.fillRect(0, horizonTopY - 20, w, h - horizonTopY + 40);

      // Soft nocturnal cloud swirls catching faint starlight & moonlight
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const cloudBands = [
        { x: 0.24, y: 0.67, rx: 0.26, ry: 0.055, alpha: 0.14 },
        { x: 0.72, y: 0.66, rx: 0.3, ry: 0.06, alpha: 0.15 },
        { x: 0.5, y: 0.76, rx: 0.38, ry: 0.07, alpha: 0.11 },
        { x: 0.15, y: 0.85, rx: 0.24, ry: 0.065, alpha: 0.1 },
        { x: 0.82, y: 0.82, rx: 0.25, ry: 0.07, alpha: 0.12 },
      ];
      for (const b of cloudBands) {
        const bx = b.x * w + Math.sin(t * 0.4 + b.y * 10) * 10;
        const by = b.y * h;
        const grad = ctx.createRadialGradient(bx, by, 4, bx, by, w * b.rx);
        grad.addColorStop(0, `rgba(186, 212, 245, ${b.alpha})`);
        grad.addColorStop(1, 'rgba(186, 212, 245, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(bx, by, w * b.rx, h * b.ry, -0.05, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Golden Metropolitan City-Light Webs
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const driftU = Math.sin(t * 0.2) * 0.008;

      for (const c of clusters) {
        const px = earthCenterX + (c.u + driftU) * w;
        const arcY =
          earthCenterY - Math.sqrt(Math.max(0, earthRadius * earthRadius - Math.pow(px - earthCenterX, 2)));
        const py = arcY + c.v * (h - horizonTopY) * 0.95;

        const cityGlow = ctx.createRadialGradient(px, py, 1, px, py, c.radius * 1.45);
        cityGlow.addColorStop(0, `rgba(255, 236, 179, ${0.58 * c.intensity})`);
        cityGlow.addColorStop(0.35, `rgba(251, 189, 82, ${0.28 * c.intensity})`);
        cityGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = cityGlow;
        ctx.beginPath();
        ctx.ellipse(px, py, c.radius * 1.5, c.radius * 0.82, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const pt of lightPoints) {
        const px = earthCenterX + (pt.u + driftU) * w;
        const dx = px - earthCenterX;
        const arcY = earthCenterY - Math.sqrt(Math.max(0, earthRadius * earthRadius - dx * dx));
        const py = arcY + pt.v * (h - horizonTopY) * 0.96;
        const shimmer = 0.78 + 0.22 * Math.sin(t * 3.1 + pt.phase);

        ctx.globalAlpha = pt.alpha * shimmer;
        ctx.fillStyle = pt.size > 1.7 ? '#FFF4CC' : '#FCD377';
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Crisp luminous atmospheric horizon rim stroke
      ctx.strokeStyle = 'rgba(170, 214, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(earthCenterX, earthCenterY, earthRadius - 0.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore(); // End Earth sphere clip

      // Subtle bottom fade into the dark space portal below
      const bottomFade = ctx.createLinearGradient(0, h * 0.88, 0, h);
      bottomFade.addColorStop(0, 'rgba(5, 7, 13, 0)');
      bottomFade.addColorStop(1, 'rgba(5, 7, 13, 0.92)');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, h * 0.88, w, h * 0.12);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
    />
  );
}

export function SpaceHomeHero() {
  return (
    <section
      aria-labelledby="home-hero-space-title"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-between overflow-hidden"
    >
      {/* Subtle deep-indigo top vignette so live colliding galaxies shimmer softly behind */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#070A16]/70 via-[#080C1B]/52 to-[#050812]/80 pointer-events-none"
      />

      {/* Earth-at-Night Curved Orbital Horizon with Golden City Lights & Atmospheric Limb */}
      <EarthNightHorizonCanvas />

      {/* Centered Editorial Hero Copy with Concise Site Brief */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 pt-20 sm:pt-24 lg:pt-28 text-center">
        <h1
          id="home-hero-space-title"
          className="text-lg sm:text-xl md:text-2xl uppercase tracking-[0.22em] text-white font-normal"
          style={{ fontFamily: 'var(--font-condensed)' }}
        >
          <span className="normal-case tracking-[0.1em] font-medium">CosmicDive</span> · Interactive
          Astronomy &amp; Spaceflight Portal
        </h1>

        <p className="max-w-md sm:max-w-lg mx-auto mt-5 text-sm sm:text-[15px] text-[#D0D6F9] leading-7 font-normal">
          A multi-page cosmic atlas featuring a real-time interactive star map, live ISS orbital
          telemetry, planetary gravity calculations, and deep-space mission archives.
        </p>
      </div>

      {/* Signature Pure-White Circular EXPLORE Link Positioned Over Earth's Illuminated Horizon */}
      <div className="relative z-10 pt-10 pb-14 sm:pb-20 flex flex-col items-center">
        <a
          href={ROUTES.explore}
          className="group relative w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-white text-[#0B0D17] flex items-center justify-center shadow-[0_12px_45px_rgba(0,0,0,0.55)] hover:shadow-[0_0_0_38px_rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400 transition-all duration-300"
        >
          <span
            className="text-xl sm:text-2xl uppercase tracking-[0.18em] font-normal text-[#0B0D17] group-hover:scale-105 transition-transform duration-300"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            EXPLORE
          </span>
        </a>
      </div>
    </section>
  );
}
