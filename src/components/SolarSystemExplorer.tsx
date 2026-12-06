import { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { CELESTIAL_BODIES, type CelestialBody } from '../data/spaceData';
import { ROUTES } from '../lib/routes';

export function SolarSystemExplorer() {
  const [selectedId, setSelectedId] = useState<string>('saturn');
  const [compareId, setCompareId] = useState<string>('earth');
  const [orbitPaused, setOrbitPaused] = useState<boolean>(false);
  const [simAngle, setSimAngle] = useState<number>(0);
  const [hoverCoord, setHoverCoord] = useState<{ x: string; y: string } | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || orbitPaused) return;

    let rafId = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setSimAngle((prev) => prev + dt * 0.22);
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [orbitPaused]);

  const primary: CelestialBody =
    CELESTIAL_BODIES.find((b) => b.id === selectedId) ?? CELESTIAL_BODIES[5];
  const secondary: CelestialBody =
    CELESTIAL_BODIES.find((b) => b.id === compareId) ?? CELESTIAL_BODIES[2];

  // Log-scaled orbit radii so inner and outer planets remain legible in one 480x480 coordinate plane
  const getOrbitRadius = (index: number) => 42 + index * 24;

  const handleSvgMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const auX = (nx * 32).toFixed(1);
    const auY = (-ny * 32).toFixed(1);
    setHoverCoord({ x: auX, y: auY });
  };

  return (
    <section
      id="solar-system-explorer"
      aria-labelledby="solar-explorer-heading"
      className="py-16 sm:py-20 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs text-slate-400 font-mono">
              Planetary Ephemeris · Heliocentric Plane
            </p>
            <h2
              id="solar-explorer-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-white mt-2"
            >
              Interactive Solar System &amp; World Comparator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={ROUTES.solarSystem3D}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open 3D Solar Model</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOrbitPaused((p) => !p)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#0D1322] border border-white/15 hover:border-white/30 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {orbitPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{orbitPaused ? 'Resume Orbits' : 'Pause Orbits'}</span>
            </button>

            <label className="inline-flex items-center gap-2 text-xs text-slate-400">
              <span className="whitespace-nowrap">Compare with</span>
              <select
                aria-label="Select planet to compare"
                value={compareId}
                onChange={(e) => setCompareId(e.target.value)}
                className="bg-[#0D1322] text-slate-100 border border-white/15 rounded-md px-3 py-2 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer"
              >
                {CELESTIAL_BODIES.map((body) => (
                  <option key={body.id} value={body.id}>
                    {body.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Premium ViewSpace-style Planet Underline Tabs */}
        <div
          role="tablist"
          aria-label="Select Solar System planet"
          className="flex items-center justify-between gap-6 overflow-x-auto border-b border-white/15 mb-8"
        >
          {CELESTIAL_BODIES.map((body) => {
            const isSelected = body.id === primary.id;
            return (
              <button
                key={body.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(body.id)}
                className={`relative pb-3.5 pt-1 text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white ${
                  isSelected
                    ? 'text-emerald-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{body.name}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2.5px] transition-opacity duration-200 ${
                    isSelected ? 'bg-emerald-400 opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 columns: Heliocentric SVG orbital map */}
          <div className="lg:col-span-7 relative rounded-xl border border-white/10 bg-[#080C17]/90 overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 text-xs font-mono text-slate-400">
              <span>Ecliptic Top-Down Projection (Log-Scaled AU)</span>
              <span className="tabular-nums text-slate-300">
                {hoverCoord ? `X ${hoverCoord.x} AU · Y ${hoverCoord.y} AU` : 'Select any world'}
              </span>
            </div>

            <div className="p-4 sm:p-6 flex items-center justify-center flex-1">
              <svg
                viewBox="0 0 480 480"
                onMouseMove={handleSvgMouseMove}
                onMouseLeave={() => setHoverCoord(null)}
                className="w-full max-w-[440px] aspect-square cursor-crosshair select-none"
                role="img"
                aria-label="Interactive heliocentric solar system orbital diagram"
              >
                {/* Crosshair axes */}
                <line x1="240" y1="14" x2="240" y2="466" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />
                <line x1="14" y1="240" x2="466" y2="240" stroke="rgba(148,163,184,0.1)" strokeWidth="1" />

                {/* Sun */}
                <circle cx="240" cy="240" r="19" fill="#F59E0B" fillOpacity="0.16" />
                <circle cx="240" cy="240" r="11" fill="#F59E0B" />

                {/* Planetary orbits & markers */}
                {CELESTIAL_BODIES.map((body, idx) => {
                  const r = getOrbitRadius(idx);
                  const angularSpeed = 1 / Math.sqrt(body.orbitAu);
                  const phaseOffset = idx * 1.15;
                  const theta = phaseOffset + simAngle * angularSpeed;
                  const cx = 240 + Math.cos(theta) * r;
                  const cy = 240 + Math.sin(theta) * r;
                  const isPrimary = body.id === primary.id;
                  const isSecondary = body.id === secondary.id;
                  const dotRadius =
                    body.id === 'jupiter'
                      ? 8
                      : body.id === 'saturn'
                        ? 7
                        : body.id === 'uranus' || body.id === 'neptune'
                          ? 6
                          : 4.5;

                  return (
                    <g key={body.id}>
                      <circle
                        cx="240"
                        cy="240"
                        r={r}
                        fill="none"
                        stroke={
                          isPrimary
                            ? 'rgba(96, 165, 250, 0.7)'
                            : isSecondary
                              ? 'rgba(245, 158, 11, 0.45)'
                              : 'rgba(148, 163, 184, 0.16)'
                        }
                        strokeWidth={isPrimary ? 1.5 : 1}
                        strokeDasharray={isSecondary && !isPrimary ? '4 4' : undefined}
                      />

                      <g
                        onClick={() => setSelectedId(body.id)}
                        className="cursor-pointer"
                      >
                        {/* Invisible larger click target */}
                        <circle cx={cx} cy={cy} r={14} fill="transparent" />

                        {body.ringed && (
                          <ellipse
                            cx={cx}
                            cy={cy}
                            rx={dotRadius * 2.1}
                            ry={dotRadius * 0.72}
                            transform={`rotate(-22 ${cx} ${cy})`}
                            fill="none"
                            stroke={body.color}
                            strokeOpacity="0.7"
                            strokeWidth="1.2"
                          />
                        )}

                        {isPrimary && (
                          <circle
                            cx={cx}
                            cy={cy}
                            r={dotRadius + 6}
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="1.2"
                          />
                        )}

                        <circle cx={cx} cy={cy} r={dotRadius} fill={body.color} />

                        <text
                          x={cx + dotRadius + 6}
                          y={cy + 3}
                          fill={isPrimary ? '#FFFFFF' : '#94A3B8'}
                          fontSize="10"
                          fontFamily='"Plus Jakarta Sans", "DM Sans", sans-serif'
                        >
                          {body.name}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right 5 columns: Precision telemetry & side-by-side comparison */}
          <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#0B101D]/90 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs text-slate-400">
                    {primary.classification} · {primary.moons}{' '}
                    {primary.moons === 1 ? 'known moon' : 'known moons'}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white mt-1">
                    {primary.name}
                  </h3>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <span className="text-xl font-semibold text-white">{primary.orbitAu}</span>
                  <span className="text-xs text-slate-400 ml-1">AU</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mt-4">{primary.summary}</p>

              {/* Key Physical Readouts */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-5 border-t border-white/10">
                <div>
                  <div className="text-xs text-slate-400">Surface Gravity</div>
                  <div className="mt-1 font-mono tabular-nums">
                    <span className="text-xl font-semibold text-white">
                      {primary.gravityMs2.toFixed(2)}
                    </span>
                    <span className="text-xs text-slate-400 ml-1.5">m/s²</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Escape Velocity</div>
                  <div className="mt-1 font-mono tabular-nums">
                    <span className="text-xl font-semibold text-white">
                      {primary.escapeVelocityKms.toFixed(2)}
                    </span>
                    <span className="text-xs text-slate-400 ml-1.5">km/s</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Mean Temperature</div>
                  <div className="mt-1 font-mono tabular-nums">
                    <span className="text-xl font-semibold text-white">{primary.meanTempC}</span>
                    <span className="text-xs text-slate-400 ml-1.5">°C</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Orbital Period</div>
                  <div className="mt-1 font-mono tabular-nums">
                    <span className="text-xl font-semibold text-white">
                      {primary.orbitalPeriodLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Atmosphere Composition */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="text-xs font-medium text-slate-300 mb-3">
                  Atmospheric Composition
                </div>
                <div className="space-y-2.5">
                  {primary.atmosphere.map((item) => (
                    <div key={item.gas}>
                      <div className="flex justify-between text-xs font-mono tabular-nums mb-1">
                        <span className="text-slate-300">{item.gas}</span>
                        <span className="text-slate-400">{item.percent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${Math.max(2, item.percent)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct comparison footer table */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                <span>Direct Comparison</span>
                <span className="font-mono text-slate-300">
                  {primary.name} vs {secondary.name}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                <div className="text-slate-400">Metric</div>
                <div className="text-right text-blue-300">{primary.name}</div>
                <div className="text-right text-amber-300">{secondary.name}</div>

                <div className="text-slate-400 pt-1 border-t border-white/5">Radius</div>
                <div className="text-right text-slate-100 pt-1 border-t border-white/5">
                  {primary.radiusKm.toLocaleString()} km
                </div>
                <div className="text-right text-slate-300 pt-1 border-t border-white/5">
                  {secondary.radiusKm.toLocaleString()} km
                </div>

                <div className="text-slate-400 pt-1 border-t border-white/5">Gravity</div>
                <div className="text-right text-slate-100 pt-1 border-t border-white/5">
                  {primary.gravityMs2.toFixed(2)} m/s²
                </div>
                <div className="text-right text-slate-300 pt-1 border-t border-white/5">
                  {secondary.gravityMs2.toFixed(2)} m/s²
                </div>

                <div className="text-slate-400 pt-1 border-t border-white/5">Orbit</div>
                <div className="text-right text-slate-100 pt-1 border-t border-white/5">
                  {primary.orbitAu} AU
                </div>
                <div className="text-right text-slate-300 pt-1 border-t border-white/5">
                  {secondary.orbitAu} AU
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
