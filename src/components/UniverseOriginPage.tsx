import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Columns2,
  Compass,
  HelpCircle,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Telescope,
  XCircle,
} from 'lucide-react';
import {
  COSMIC_EPOCHS,
  COSMIC_MYTH_CHECKS,
  EVIDENCE_PILLARS,
  ORIGIN_THEORIES,
  type CosmicEpoch,
  type OriginTheory,
  type TheoryStatus,
} from '../data/universeOriginData';
import { ROUTES } from '../lib/routes';
import { UniverseOriginIcon } from './UniverseOriginIcon';
import { ParallaxLayer, RevealOnScroll } from './MotionPrimitives';

type OriginTab = 'timeline' | 'theories' | 'evidence';

function statusToneClasses(status: TheoryStatus): string {
  if (status === 'consensus') return 'text-emerald-400';
  if (status === 'active') return 'text-sky-300';
  return 'text-slate-400';
}

/**
 * High-DPI animated HTML5 Canvas simulating each of the 7 cosmic epochs in real time.
 */
function CosmicEpochCanvas({ epoch }: { epoch: CosmicEpoch }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    // Deterministic pseudo-random stars / particles so transitions feel smooth and crisp
    const particles = Array.from({ length: 90 }, (_, i) => {
      const a = ((i * 137.508) % 360) * (Math.PI / 180);
      const r = 0.08 + ((i * 29) % 100) / 115;
      return {
        angle: a,
        radius: r,
        size: 1.2 + (i % 4) * 0.75,
        speed: 0.25 + (i % 5) * 0.14,
        phase: i * 0.7,
        hue: i % 3 === 0 ? '#93C5FD' : i % 3 === 1 ? '#FDE68A' : '#FFFFFF',
      };
    });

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

      const t = prefersReducedMotion ? 1.5 : nowMs * 0.001;
      const cx = w / 2;
      const cy = h / 2;
      const minDim = Math.min(w, h);

      // Clean deep obsidian stage
      ctx.fillStyle = '#050812';
      ctx.fillRect(0, 0, w, h);

      // Subtle calibration coordinate crosshair
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();

      if (epoch.visualMode === 'singularity') {
        const pulse = 1 + Math.sin(t * 3.2) * 0.12;
        const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, minDim * 0.42 * pulse);
        glow.addColorStop(0, 'rgba(255, 255, 255, 1)');
        glow.addColorStop(0.14, 'rgba(253, 230, 138, 0.92)');
        glow.addColorStop(0.4, 'rgba(245, 158, 11, 0.28)');
        glow.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * 0.42 * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Quantum probability ripples
        for (let i = 0; i < 4; i++) {
          const ringR = ((t * 36 + i * 32) % (minDim * 0.44)) + 10;
          const alpha = Math.max(0, 0.45 * (1 - ringR / (minDim * 0.46)));
          ctx.strokeStyle = `rgba(253, 230, 138, ${alpha})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (epoch.visualMode === 'inflation') {
        // Exponentially stretching spacetime grid
        const expand = ((t * 0.35) % 1);
        const spacing = 22 + expand * 44;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 1;
        for (let x = cx % spacing; x < w; x += spacing) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = cy % spacing; y < h; y += spacing) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Expanding inflation wave fronts
        for (let i = 0; i < 5; i++) {
          const frac = (t * 0.45 + i * 0.2) % 1;
          const r = frac * frac * minDim * 0.65;
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - frac) * 0.7})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        const core = ctx.createRadialGradient(cx, cy, 2, cx, cy, minDim * 0.22);
        core.addColorStop(0, 'rgba(224, 242, 254, 0.95)');
        core.addColorStop(0.5, 'rgba(56, 189, 248, 0.35)');
        core.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * 0.22, 0, Math.PI * 2);
        ctx.fill();
      } else if (epoch.visualMode === 'plasma') {
        // Hot glowing soup of protons, neutrons & photons
        const soup = ctx.createRadialGradient(cx, cy, 10, cx, cy, minDim * 0.56);
        soup.addColorStop(0, 'rgba(251, 146, 60, 0.36)');
        soup.addColorStop(0.65, 'rgba(234, 88, 12, 0.16)');
        soup.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = soup;
        ctx.fillRect(0, 0, w, h);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const px = cx + Math.cos(p.angle + t * p.speed * 1.4) * p.radius * w * 0.44;
          const py = cy + Math.sin(p.angle * 1.3 + t * p.speed * 1.2) * p.radius * h * 0.42;
          ctx.fillStyle = i % 2 === 0 ? '#FB923C' : i % 3 === 0 ? '#FDE68A' : '#38BDF8';
          ctx.beginPath();
          ctx.arc(px, py, p.size * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (epoch.visualMode === 'cmb') {
        // Mottled Cosmic Microwave Background temperature map + free-streaming light rays
        const sphereR = minDim * 0.36;
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, sphereR * 1.32, sphereR * 0.88, 0, 0, Math.PI * 2);
        ctx.clip();

        const bg = ctx.createLinearGradient(cx - sphereR * 1.3, cy - sphereR, cx + sphereR * 1.3, cy + sphereR);
        bg.addColorStop(0, '#1E3A8A');
        bg.addColorStop(0.45, '#0F766E');
        bg.addColorStop(0.75, '#D97706');
        bg.addColorStop(1, '#1D4ED8');
        ctx.fillStyle = bg;
        ctx.fillRect(cx - sphereR * 1.4, cy - sphereR, sphereR * 2.8, sphereR * 2);

        // Temperature anisotropy patches (seeds of future galaxies)
        for (let i = 0; i < 42; i++) {
          const p = particles[i];
          const mx = cx + Math.cos(p.angle + t * 0.08) * p.radius * sphereR * 1.15;
          const my = cy + Math.sin(p.angle * 1.7 - t * 0.05) * p.radius * sphereR * 0.72;
          const r = 10 + (i % 5) * 8;
          const grad = ctx.createRadialGradient(mx, my, 1, mx, my, r);
          const warm = i % 2 === 0;
          grad.addColorStop(0, warm ? 'rgba(253, 224, 71, 0.55)' : 'rgba(56, 189, 248, 0.55)');
          grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.ellipse(cx, cy, sphereR * 1.32, sphereR * 0.88, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (epoch.visualMode === 'first-stars') {
        // Cosmic dark matter filaments with bright newborn blue stars igniting
        const nodes = particles.slice(0, 26).map((p) => ({
          x: cx + Math.cos(p.angle) * p.radius * w * 0.44,
          y: cy + Math.sin(p.angle) * p.radius * h * 0.42,
          phase: p.phase,
        }));

        ctx.strokeStyle = 'rgba(96, 165, 250, 0.16)';
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const dx = nodes[i].x - nodes[j].x;
            const dy = nodes[i].y - nodes[j].y;
            if (dx * dx + dy * dy < 120 * 120) {
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
        }

        for (const n of nodes) {
          const twinkle = 0.65 + 0.35 * Math.sin(t * 2.4 + n.phase);
          const starGlow = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, 18 * twinkle);
          starGlow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
          starGlow.addColorStop(0.3, 'rgba(96, 165, 250, 0.65)');
          starGlow.addColorStop(1, 'rgba(5, 8, 18, 0)');
          ctx.fillStyle = starGlow;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 18 * twinkle, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (epoch.visualMode === 'galaxies') {
        // Rotating spiral galaxy + background stars
        for (let i = 0; i < 40; i++) {
          const p = particles[i + 40];
          const sx = ((p.angle * 97) % w + w) % w;
          const sy = ((p.phase * 73) % h + h) % h;
          ctx.fillStyle = 'rgba(226, 232, 240, 0.45)';
          ctx.beginPath();
          ctx.arc(sx, sy, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }

        const spin = t * 0.25;
        for (let arm = 0; arm < 3; arm++) {
          const armOffset = (arm * Math.PI * 2) / 3;
          for (let k = 0; k < 44; k++) {
            const frac = k / 44;
            const angle = armOffset + frac * 3.8 + spin;
            const r = frac * minDim * 0.4;
            const gx = cx + Math.cos(angle) * r * 1.25;
            const gy = cy + Math.sin(angle) * r * 0.68;
            ctx.fillStyle = frac < 0.25 ? '#FEF3C7' : frac < 0.6 ? '#C4B5FD' : '#60A5FA';
            ctx.globalAlpha = 0.85 - frac * 0.45;
            ctx.beginPath();
            ctx.arc(gx, gy, 2.4 - frac * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;

        const bulge = ctx.createRadialGradient(cx, cy, 2, cx, cy, minDim * 0.14);
        bulge.addColorStop(0, 'rgba(255, 251, 235, 0.98)');
        bulge.addColorStop(0.5, 'rgba(167, 139, 250, 0.4)');
        bulge.addColorStop(1, 'rgba(5, 8, 18, 0)');
        ctx.fillStyle = bulge;
        ctx.beginPath();
        ctx.arc(cx, cy, minDim * 0.14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Accelerating cosmos: expanding galaxies drifting apart with subtle dark-energy flow arrows
        for (let i = 0; i < 48; i++) {
          const p = particles[i];
          const drift = ((p.radius + t * 0.08) % 0.96) + 0.04;
          const gx = cx + Math.cos(p.angle) * drift * w * 0.48;
          const gy = cy + Math.sin(p.angle) * drift * h * 0.45;
          const alpha = Math.sin(drift * Math.PI) * 0.95;

          ctx.fillStyle = i % 3 === 0 ? '#34D399' : i % 3 === 1 ? '#93C5FD' : '#F8FAFC';
          ctx.globalAlpha = Math.max(0.15, alpha);
          ctx.beginPath();
          ctx.ellipse(gx, gy, p.size * 2.1, p.size * 0.9, p.angle, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // Subtle outward expansion ring indicator
        const ringFrac = (t * 0.28) % 1;
        ctx.strokeStyle = `rgba(52, 211, 153, ${(1 - ringFrac) * 0.4})`;
        ctx.setLineDash([4, 6]);
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(cx, cy, 26 + ringFrac * minDim * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [epoch]);

  return (
    <canvas
      ref={canvasRef}
      aria-label={`Interactive simulation of ${epoch.title}`}
      className="w-full h-[260px] sm:h-[310px] block rounded-lg"
    />
  );
}

/**
 * Custom crisp conceptual SVG diagrams tailored to each cosmological origin theory.
 */
function TheoryDiagramSvg({ theory }: { theory: OriginTheory }) {
  return (
    <svg
      viewBox="0 0 360 180"
      className="w-full h-44 rounded-lg bg-[#050812] border border-white/10"
      role="img"
      aria-label={`Conceptual diagram of ${theory.name}`}
    >
      {theory.diagramType === 'big-bang' && (
        <g>
          {/* Expanding cosmic cone from t=0 to today */}
          <path
            d="M42 90 C 80 86, 108 38, 324 26 L 324 154 C 108 142, 80 94, 42 90 Z"
            fill="rgba(52, 211, 153, 0.1)"
            stroke="#34D399"
            strokeWidth="1.8"
          />
          <line x1="108" y1="44" x2="108" y2="136" stroke="#F59E0B" strokeDasharray="3 3" />
          <circle cx="42" cy="90" r="6" fill="#FDE68A" />
          <circle cx="42" cy="90" r="14" fill="rgba(253, 230, 138, 0.25)" />
          {[
            [180, 72],
            [235, 112],
            [268, 60],
            [295, 92],
            [210, 90],
          ].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r="3" fill="#93C5FD" />
          ))}
          <text x="26" y="168" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            t = 0
          </text>
          <text x="95" y="168" fill="#FBBF24" fontSize="10" fontFamily="monospace">
            CMB
          </text>
          <text x="275" y="168" fill="#34D399" fontSize="10" fontFamily="monospace">
            13.8 Gyr
          </text>
        </g>
      )}

      {theory.diagramType === 'big-bounce' && (
        <g>
          {/* Contracting prior cosmos -> quantum bounce -> expanding new cosmos */}
          <path
            d="M32 32 C 120 42, 156 80, 180 84 C 204 80, 240 42, 328 32"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <path
            d="M32 148 C 120 138, 156 100, 180 96 C 204 100, 240 138, 328 148"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2"
          />
          <circle cx="180" cy="90" r="11" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" />
          <circle cx="180" cy="90" r="4" fill="#FDE68A" />
          <text x="38" y="94" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Contracting →
          </text>
          <text x="150" y="168" fill="#38BDF8" fontSize="10" fontFamily="monospace">
            Quantum Bounce
          </text>
          <text x="232" y="94" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
            → Expanding
          </text>
        </g>
      )}

      {theory.diagramType === 'multiverse' && (
        <g>
          {/* Pocket bubble universes emerging from eternally inflating backdrop */}
          <circle
            cx="102"
            cy="92"
            r="44"
            fill="rgba(167, 139, 250, 0.14)"
            stroke="#A78BFA"
            strokeWidth="1.8"
          />
          <circle
            cx="215"
            cy="68"
            r="34"
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#38BDF8"
            strokeWidth="1.6"
          />
          <circle
            cx="265"
            cy="122"
            r="26"
            fill="rgba(52, 211, 153, 0.14)"
            stroke="#34D399"
            strokeWidth="1.6"
          />
          <circle
            cx="176"
            cy="132"
            r="18"
            fill="rgba(251, 191, 36, 0.14)"
            stroke="#FBBF24"
            strokeWidth="1.4"
          />
          <text x="74" y="95" fill="#E9D5FF" fontSize="10" fontFamily="monospace">
            Our Bubble
          </text>
          <text x="190" y="71" fill="#BAE6FD" fontSize="9" fontFamily="monospace">
            Pocket B
          </text>
          <text x="243" y="125" fill="#A7F3D0" fontSize="9" fontFamily="monospace">
            Pocket C
          </text>
          <text x="24" y="168" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Eternally inflating background space
          </text>
        </g>
      )}

      {theory.diagramType === 'quantum-vacuum' && (
        <g>
          {/* Fluctuating zero-energy baseline + tunneling bubble */}
          <line x1="24" y1="92" x2="336" y2="92" stroke="rgba(148,163,184,0.35)" strokeDasharray="4 4" />
          <path
            d="M28 92 Q 52 72, 76 92 T 124 92 T 172 92"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
          />
          <path
            d="M172 92 C 192 92, 206 38, 254 38 C 302 38, 326 62, 332 92"
            fill="rgba(96, 165, 250, 0.15)"
            stroke="#93C5FD"
            strokeWidth="2"
          />
          <text x="28" y="114" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Net Energy = 0
          </text>
          <text x="206" y="74" fill="#BFDBFE" fontSize="10" fontFamily="monospace">
            Matter (+E)
          </text>
          <text x="206" y="114" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Gravity (−E)
          </text>
          <text x="172" y="168" fill="#60A5FA" fontSize="10" fontFamily="monospace">
            Quantum Tunneling → Inflation
          </text>
        </g>
      )}

      {theory.diagramType === 'brane-collision' && (
        <g>
          {/* Two 3D membranes approaching and colliding */}
          <polygon
            points="54,44 156,30 176,126 74,140"
            fill="rgba(245, 158, 11, 0.14)"
            stroke="#F59E0B"
            strokeWidth="1.8"
          />
          <polygon
            points="186,30 288,44 268,140 166,126"
            fill="rgba(56, 189, 248, 0.14)"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />
          <circle cx="176" cy="85" r="14" fill="rgba(253, 230, 138, 0.35)" />
          <circle cx="176" cy="85" r="5" fill="#FEF08A" />
          <text x="72" y="92" fill="#FDE68A" fontSize="10" fontFamily="monospace">
            Brane 1
          </text>
          <text x="212" y="92" fill="#BAE6FD" fontSize="10" fontFamily="monospace">
            Brane 2
          </text>
          <text x="88" y="168" fill="#F59E0B" fontSize="10" fontFamily="monospace">
            Collision releases hot Big Bang energy
          </text>
        </g>
      )}

      {theory.diagramType === 'steady-state' && (
        <g>
          {/* Eternal horizontal band where new atoms keep density unchanged */}
          <rect
            x="30"
            y="42"
            width="300"
            height="92"
            rx="6"
            fill="rgba(148, 163, 184, 0.08)"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
          {[
            [70, 68],
            [115, 108],
            [165, 70],
            [215, 105],
            [265, 68],
            [300, 104],
          ].map(([x, y], idx) => (
            <g key={idx}>
              <circle cx={x} cy={y} r="5" fill={idx % 2 === 0 ? '#CBD5E1' : '#34D399'} />
              {idx % 2 === 1 && (
                <text x={x + 8} y={y + 3} fill="#34D399" fontSize="9" fontFamily="monospace">
                  +new
                </text>
              )}
            </g>
          ))}
          <text x="34" y="168" fill="#94A3B8" fontSize="10" fontFamily="monospace">
            Constant density forever (Ruled out by CMB)
          </text>
        </g>
      )}
    </svg>
  );
}

export function UniverseOriginPage() {
  const initialParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const paramTab = initialParams?.get('tab');
  const paramId = initialParams?.get('id') ?? '';

  const [activeTab, setActiveTab] = useState<OriginTab>(() =>
    paramTab === 'timeline' || paramTab === 'theories' || paramTab === 'evidence'
      ? paramTab
      : 'timeline'
  );

  // Interactive Timeline State
  const [epochIdx, setEpochIdx] = useState<number>(() => {
    if (paramTab === 'timeline' && paramId) {
      const idx = COSMIC_EPOCHS.findIndex((e) => e.id === paramId);
      if (idx >= 0) return idx;
    }
    return 0;
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Theories Explorer State
  const [selectedTheoryId, setSelectedTheoryId] = useState<string>(() => {
    if (paramTab === 'theories' && paramId && ORIGIN_THEORIES.some((t) => t.id === paramId)) {
      return paramId;
    }
    return ORIGIN_THEORIES[0].id;
  });
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [compareAId, setCompareAId] = useState<string>('big-bang');
  const [compareBId, setCompareBId] = useState<string>('big-bounce');

  // Evidence & Myth-Buster State
  const [activeEvidenceId, setActiveEvidenceId] = useState<string>(() => {
    if (paramTab === 'evidence' && paramId && EVIDENCE_PILLARS.some((e) => e.id === paramId)) {
      return paramId;
    }
    return EVIDENCE_PILLARS[0].id;
  });
  const [mythAnswers, setMythAnswers] = useState<Record<string, boolean>>({});

  const activeEpoch = COSMIC_EPOCHS[epochIdx] ?? COSMIC_EPOCHS[0];
  const selectedTheory =
    ORIGIN_THEORIES.find((t) => t.id === selectedTheoryId) ?? ORIGIN_THEORIES[0];
  const compareA = ORIGIN_THEORIES.find((t) => t.id === compareAId) ?? ORIGIN_THEORIES[0];
  const compareB = ORIGIN_THEORIES.find((t) => t.id === compareBId) ?? ORIGIN_THEORIES[1];
  const activeEvidence =
    EVIDENCE_PILLARS.find((e) => e.id === activeEvidenceId) ?? EVIDENCE_PILLARS[0];

  // Auto-advance epochs cleanly when playing
  useEffect(() => {
    if (!isPlaying || activeTab !== 'timeline') return;
    const timer = window.setInterval(() => {
      setEpochIdx((prev) => {
        if (prev >= COSMIC_EPOCHS.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeTab]);

  const answeredCount = Object.keys(mythAnswers).length;
  const correctCount = COSMIC_MYTH_CHECKS.filter(
    (m) => mythAnswers[m.id] !== undefined && mythAnswers[m.id] === m.isTrue
  ).length;

  return (
    <div className="pb-20">
      {/* Clean Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#070B14]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <a
              href={ROUTES.explore}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Explore</span>
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <span className="text-emerald-400 font-medium">Origin of the Universe</span>
          </div>
          <span className="text-slate-400">Interactive Cosmology Guide</span>
        </div>
      </div>

      {/* Focused, Breathable Header + 3-Tab Switcher */}
      <header className="pt-10 pb-8 border-b border-white/10 bg-[#070A12]/75">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ParallaxLayer speed={-0.03} maxOffsetPx={12}>
            <div className="max-w-2xl flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-emerald-400/40 bg-emerald-500/15 flex items-center justify-center text-emerald-300 shrink-0 mt-1">
                <UniverseOriginIcon className="w-7 h-7" />
              </div>
              <div>
                <h1
                  className="font-display font-semibold text-white leading-[1.12]"
                  style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.85rem)', textWrap: 'balance' }}
                >
                  How Did the Universe Begin?
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Step through 13.8 billion years of cosmic history, compare six scientific theories
                  of origin, and test common myths against real astronomical evidence.
                </p>
              </div>
            </div>
          </ParallaxLayer>

          {/* 3 Calm Top-Level Mode Tabs */}
          <div
            role="tablist"
            aria-label="Origin of the Universe sections"
            className="mt-7 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-white/12 bg-[#0B101D]/95"
          >
            {(
              [
                { id: 'timeline', label: '1. Cosmic Timeline', icon: Compass },
                { id: 'theories', label: '2. Origin Theories (6)', icon: Columns2 },
                { id: 'evidence', label: '3. Proof & Myth-Buster', icon: Telescope },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Focused Workspace (Only 1 Mode Active at a Time) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* MODE 1: INTERACTIVE COSMIC TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 7 Columns: Live Interactive Canvas & Playback Controls */}
              <div className="lg:col-span-7 rounded-xl border border-white/12 bg-[#0B101D]/94 p-4 sm:p-5 flex flex-col justify-between">
                <div className="relative rounded-lg overflow-hidden border border-white/10 bg-[#050812]">
                  <CosmicEpochCanvas epoch={activeEpoch} />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded bg-[#050812]/85 border border-white/15 font-mono tabular-nums text-[11px] text-white">
                      Stage {activeEpoch.step} of {COSMIC_EPOCHS.length}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#050812]/85 border border-white/15 font-mono tabular-nums text-[11px] text-emerald-300">
                      {activeEpoch.ageLabel}
                    </span>
                  </div>
                </div>

                {/* Playback & Scrubber Bar */}
                <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!isPlaying && epochIdx === COSMIC_EPOCHS.length - 1) {
                            setEpochIdx(0);
                          }
                          setIsPlaying((prev) => !prev);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlaying ? 'Pause' : 'Play Journey'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setEpochIdx((prev) => Math.max(0, prev - 1));
                        }}
                        disabled={epochIdx === 0}
                        className="px-3 py-2 text-xs font-medium text-slate-200 hover:text-white disabled:opacity-40 border border-white/15 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsPlaying(false);
                          setEpochIdx((prev) => Math.min(COSMIC_EPOCHS.length - 1, prev + 1));
                        }}
                        disabled={epochIdx === COSMIC_EPOCHS.length - 1}
                        className="px-3 py-2 text-xs font-medium text-slate-200 hover:text-white disabled:opacity-40 border border-white/15 rounded-lg transition-colors cursor-pointer disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setEpochIdx(0);
                      }}
                      className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restart</span>
                    </button>
                  </div>

                  {/* Labeled Scrubber */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <label htmlFor="epoch-scrubber">Cosmic Time Scrubber</label>
                      <span className="font-mono tabular-nums text-slate-200">
                        {activeEpoch.step}. {activeEpoch.title}
                      </span>
                    </div>
                    <input
                      id="epoch-scrubber"
                      type="range"
                      min={0}
                      max={COSMIC_EPOCHS.length - 1}
                      step={1}
                      value={epochIdx}
                      onChange={(e) => {
                        setIsPlaying(false);
                        setEpochIdx(Number(e.target.value));
                      }}
                      className="w-full h-2 accent-emerald-400 bg-white/15 rounded-full cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Right 5 Columns: Plain-English Concept Deck */}
              <div className="lg:col-span-5 rounded-xl border border-white/12 bg-[#0B101D]/94 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-emerald-400">
                      Stage 0{activeEpoch.step} · {activeEpoch.ageLabel}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-white mt-1">
                      {activeEpoch.title}
                    </h2>
                  </div>

                  {/* Compact Live Cosmic Readings */}
                  <div className="grid grid-cols-2 gap-3 p-3.5 rounded-lg border border-white/10 bg-[#070B14]">
                    <div>
                      <div className="text-[11px] text-slate-400">Temperature</div>
                      <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
                        {activeEpoch.temperature}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-400">Cosmic Scale</div>
                      <div className="text-xs font-medium text-slate-200 mt-0.5">
                        {activeEpoch.scaleNote}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold text-slate-300">What Happened</h3>
                    <p className="text-sm text-slate-200 leading-relaxed mt-1.5">
                      {activeEpoch.summary}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-lg border border-amber-300/25 bg-amber-400/[0.06]">
                    <div className="text-xs font-semibold text-amber-200">Think of it like...</div>
                    <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed mt-1">
                      {activeEpoch.analogy}
                    </p>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-emerald-400">How We Know</div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-1">
                      {activeEpoch.evidence}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab('theories')}
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer"
                  >
                    <span>Explore 6 Origin Theories next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Clean Clickable 7-Stage Step Strip */}
            <RevealOnScroll distancePx={14}>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {COSMIC_EPOCHS.map((ep, idx) => {
                  const active = idx === epochIdx;
                  return (
                    <button
                      key={ep.id}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setEpochIdx(idx);
                      }}
                      className={`card-interactive p-3 rounded-lg border text-left cursor-pointer ${
                        active
                          ? 'border-emerald-400 bg-emerald-500/15 text-white'
                          : 'border-white/10 bg-[#0B101D]/85 text-slate-400 hover:text-white hover:border-white/25'
                      }`}
                    >
                      <div className="font-mono tabular-nums text-[10px] text-emerald-400">
                        0{ep.step}
                      </div>
                      <div className="text-xs font-medium mt-0.5 truncate">{ep.title}</div>
                    </button>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        )}

        {/* MODE 2: COMPARE 6 ORIGIN THEORIES */}
        {activeTab === 'theories' && (
          <div className="space-y-6">
            {/* Selector & Compare Toggle Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              {!compareMode ? (
                <div
                  role="tablist"
                  aria-label="Choose a cosmological theory"
                  className="flex flex-wrap items-center gap-2"
                >
                  {ORIGIN_THEORIES.map((theory) => {
                    const active = theory.id === selectedTheory.id;
                    return (
                      <button
                        key={theory.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedTheoryId(theory.id)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                            : 'border-white/12 bg-[#0B101D]/90 text-slate-300 hover:text-white hover:border-white/25'
                        }`}
                      >
                        {theory.shortName}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="text-sm text-slate-300">
                  Pick any two theories below to compare them side by side.
                </div>
              )}

              <button
                type="button"
                onClick={() => setCompareMode((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  compareMode
                    ? 'border-emerald-400 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/15 bg-[#0B101D]/90 text-slate-200 hover:text-white hover:border-white/30'
                }`}
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span>{compareMode ? 'Back to Single View' : 'Compare Two Side by Side'}</span>
              </button>
            </div>

            {!compareMode ? (
              /* Single Focused Theory Spotlight Card */
              <div className="rounded-xl border border-white/12 bg-[#0B101D]/94 p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left 5 Columns: Custom Visual Diagram + Metadata */}
                  <div className="lg:col-span-5 space-y-4">
                    <TheoryDiagramSvg theory={selectedTheory} />

                    <div className="p-4 rounded-lg border border-white/10 bg-[#070B14] space-y-2 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">Scientific Standing</span>
                        <span className={`font-medium ${statusToneClasses(selectedTheory.status)}`}>
                          {selectedTheory.statusLabel}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">Era</span>
                        <span className="font-mono tabular-nums text-slate-200">
                          {selectedTheory.era}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-white/10">
                        <span className="text-slate-400 block">Key Thinkers</span>
                        <span className="text-slate-200 mt-0.5 block">
                          {selectedTheory.proposers}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right 7 Columns: Calm Clear Explanation */}
                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                        {selectedTheory.name}
                      </h2>
                      <p className="text-base text-emerald-200/95 mt-2 leading-relaxed">
                        {selectedTheory.oneLiner}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-slate-300">How It Works</h3>
                      <p className="text-sm text-slate-300 leading-relaxed mt-1.5">
                        {selectedTheory.howItWorks}
                      </p>
                    </div>

                    <div className="p-4 rounded-lg border border-amber-300/25 bg-amber-400/[0.06]">
                      <div className="text-xs font-semibold text-amber-200">Simple Analogy</div>
                      <p className="text-sm text-amber-100/90 leading-relaxed mt-1">
                        {selectedTheory.analogy}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div className="p-4 rounded-lg border border-white/10 bg-[#070B14]">
                        <h3 className="text-xs font-semibold text-emerald-400 mb-2.5">
                          Why Scientists Study It
                        </h3>
                        <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          {selectedTheory.strengths.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-emerald-400 shrink-0">+</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-4 rounded-lg border border-white/10 bg-[#070B14]">
                        <h3 className="text-xs font-semibold text-amber-300 mb-2.5">
                          Open Questions &amp; Limits
                        </h3>
                        <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                          {selectedTheory.challenges.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <span className="text-amber-300 shrink-0">?</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Side-by-Side Theory Comparator */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                  {
                    label: 'Theory A',
                    theory: compareA,
                    onChange: setCompareAId,
                  },
                  {
                    label: 'Theory B',
                    theory: compareB,
                    onChange: setCompareBId,
                  },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    className="card-interactive rounded-xl border border-white/12 hover:border-emerald-400/45 bg-[#0B101D]/94 p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <label className="text-xs font-medium text-slate-400">{slot.label}</label>
                      <select
                        value={slot.theory.id}
                        onChange={(e) => slot.onChange(e.target.value)}
                        aria-label={`Select ${slot.label}`}
                        className="px-3 py-1.5 text-xs font-medium text-white bg-[#070B14] border border-white/15 rounded-lg focus:outline-none focus:border-emerald-400 cursor-pointer"
                      >
                        {ORIGIN_THEORIES.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <TheoryDiagramSvg theory={slot.theory} />

                    <div>
                      <div className={`text-xs font-medium ${statusToneClasses(slot.theory.status)}`}>
                        {slot.theory.statusLabel} · {slot.theory.era}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white mt-1">
                        {slot.theory.name}
                      </h3>
                      <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                        {slot.theory.oneLiner}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg border border-white/10 bg-[#070B14]">
                      <div className="text-[11px] font-semibold text-amber-200">Analogy</div>
                      <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                        {slot.theory.analogy}
                      </p>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="font-semibold text-emerald-400">Key Strength</div>
                      <p className="text-slate-300 leading-relaxed">{slot.theory.strengths[0]}</p>
                      <div className="font-semibold text-amber-300 pt-2">Main Challenge</div>
                      <p className="text-slate-300 leading-relaxed">{slot.theory.challenges[0]}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* MODE 3: EVIDENCE PILLARS & INTERACTIVE MYTH-BUSTER */}
        {activeTab === 'evidence' && (
          <div className="space-y-10">
            {/* 4 Pillars of Proof (Interactive Detail Viewer) */}
            <div>
              <div className="mb-5">
                <h2 className="font-display text-2xl font-semibold text-white">
                  4 Real Clues Astronomers Found
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Click any clue to see how telescopes and detectors actually measure our cosmic
                  origin.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-5 space-y-2.5">
                  {EVIDENCE_PILLARS.map((pillar, idx) => {
                    const active = pillar.id === activeEvidence.id;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => setActiveEvidenceId(pillar.id)}
                        className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'border-emerald-400 bg-emerald-500/12 text-white'
                            : 'border-white/10 bg-[#0B101D]/90 text-slate-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold">
                            0{idx + 1}. {pillar.title}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ${
                              active ? 'text-emerald-400' : 'text-slate-500'
                            }`}
                          />
                        </div>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                          {pillar.shortFact}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 rounded-xl border border-white/12 bg-[#0B101D]/94 p-6 sm:p-7 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="text-xs text-emerald-400 font-medium">
                      {activeEvidence.discoveredBy}
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {activeEvidence.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {activeEvidence.explanation}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-baseline justify-between gap-4">
                    <span className="text-xs text-slate-400">{activeEvidence.metricLabel}</span>
                    <span className="font-mono tabular-nums text-xl font-semibold text-emerald-300">
                      {activeEvidence.metricValue}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Fact vs. Myth Check */}
            <div className="pt-8 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Interactive Check</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-white mt-1">
                    Fact or Myth? Test Your Cosmic Intuition
                  </h2>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="font-mono tabular-nums text-slate-300">
                    Score: {correctCount} / {COSMIC_MYTH_CHECKS.length}
                  </span>
                  {answeredCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setMythAnswers({})}
                      className="text-slate-400 hover:text-white underline underline-offset-4 cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                {COSMIC_MYTH_CHECKS.map((item, idx) => {
                  const chosen = mythAnswers[item.id];
                  const answered = chosen !== undefined;
                  const isCorrect = answered && chosen === item.isTrue;

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-white/12 bg-[#0B101D]/92 p-5"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <p className="text-sm sm:text-base text-white leading-snug">
                          <span className="font-mono tabular-nums text-slate-400 mr-2">
                            {idx + 1}.
                          </span>
                          {item.statement}
                        </p>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setMythAnswers((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                              chosen === true
                                ? item.isTrue
                                  ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                                  : 'bg-rose-500/20 text-rose-200 border-rose-400/60'
                                : 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                            }`}
                          >
                            Fact
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setMythAnswers((prev) => ({ ...prev, [item.id]: false }))
                            }
                            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                              chosen === false
                                ? !item.isTrue
                                  ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                                  : 'bg-rose-500/20 text-rose-200 border-rose-400/60'
                                : 'border-white/15 text-slate-200 hover:bg-white/[0.06]'
                            }`}
                          >
                            Myth
                          </button>
                        </div>
                      </div>

                      {answered && (
                        <div className="mt-4 pt-3.5 border-t border-white/10 flex items-start gap-2.5 text-xs sm:text-sm">
                          {isCorrect ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                          )}
                          <div>
                            <div
                              className={`font-semibold ${
                                isCorrect ? 'text-emerald-300' : 'text-amber-200'
                              }`}
                            >
                              {isCorrect ? 'Spot on! ' : 'Good guess — '}
                              {item.verdictLabel}
                            </div>
                            <p className="text-slate-300 mt-1 leading-relaxed">
                              {item.explanation}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Calm Next-Step Links */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <a
            href={ROUTES.category('deep-universe')}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-300 transition-colors"
          >
            <span>Explore Deep Universe Articles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={ROUTES.solarSystem3D}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-300 transition-colors"
            >
              <span>3D Solar System</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={ROUTES.spaceClub}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Junior Space Club</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
