import { useCallback, useRef, useState } from 'react';
import { ChevronDown, Scale } from 'lucide-react';
import { useDismissibleLayer } from '../hooks/useDismissibleLayer';

interface CelestialBodyGravity {
  id: string;
  name: string;
  gFactor: number; // Relative to Earth surface gravity (9.80665 m/s²)
  surfaceGravityMs2: number;
  barColor: string;
  note: string;
}

const CELESTIAL_BODIES: CelestialBodyGravity[] = [
  {
    id: 'moon',
    name: 'Moon',
    gFactor: 0.165,
    surfaceGravityMs2: 1.62,
    barColor: '#CBD5E1',
    note: 'About one-sixth of Earth gravity — effortless high leaps.',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    gFactor: 0.378,
    surfaceGravityMs2: 3.7,
    barColor: '#94A3B8',
    note: 'Dense iron core gives small Mercury nearly Martian gravity.',
  },
  {
    id: 'mars',
    name: 'Mars',
    gFactor: 0.379,
    surfaceGravityMs2: 3.72,
    barColor: '#F97316',
    note: 'Roughly 38% of Earth weight across rusty canyons.',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    gFactor: 0.886,
    surfaceGravityMs2: 8.69,
    barColor: '#67E8F9',
    note: 'Lighter than Earth at cloud tops despite 14.5× Earth mass.',
  },
  {
    id: 'venus',
    name: 'Venus',
    gFactor: 0.904,
    surfaceGravityMs2: 8.87,
    barColor: '#FBBF24',
    note: 'Closest planetary gravity twin to Earth in the Solar System.',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    gFactor: 1.065,
    surfaceGravityMs2: 10.44,
    barColor: '#FDE68A',
    note: 'Low mean density keeps cloud-top weight just above Earth.',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    gFactor: 1.137,
    surfaceGravityMs2: 11.15,
    barColor: '#60A5FA',
    note: 'Compact ice-giant core produces noticeably heavier pull.',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    gFactor: 2.528,
    surfaceGravityMs2: 24.79,
    barColor: '#FB923C',
    note: 'Over 2.5× Earth gravity at its upper ammonia cloud deck.',
  },
  {
    id: 'sun',
    name: 'Sun',
    gFactor: 27.94,
    surfaceGravityMs2: 274.0,
    barColor: '#FACC15',
    note: 'Crushing stellar photosphere pull — nearly 28× Earth weight.',
  },
];

type WeightUnit = 'kg' | 'lb';

function formatWeight(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0.0';
  if (value >= 1000) return Math.round(value).toLocaleString();
  return value.toFixed(1);
}

/**
 * Maps gravity factor cleanly onto a 0–100% calibrated meter scale:
 * Planetary worlds (0.16g -> 2.53g) span 6% -> 90%, while Solar gravity (27.9g) fills 100%.
 */
function gravityMeterPercent(gFactor: number): number {
  if (gFactor > 5) return 100;
  return Math.min(92, Math.max(6, (gFactor / 2.65) * 90));
}

export function CelestialWeightMeter() {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [unit, setUnit] = useState<WeightUnit>('kg');
  const [weightInput, setWeightInput] = useState<string>('70');
  const [selectedBodyId, setSelectedBodyId] = useState<string | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  const closeMeter = useCallback(() => setIsExpanded(false), []);

  useDismissibleLayer({
    enabled: isExpanded,
    onDismiss: closeMeter,
    containerRef,
  });

  const parsedWeight = Math.max(0, Math.min(99999, Number.parseFloat(weightInput) || 0));
  const selectedBody =
    selectedBodyId ? CELESTIAL_BODIES.find((b) => b.id === selectedBodyId) ?? null : null;
  const selectedWeight = selectedBody ? parsedWeight * selectedBody.gFactor : null;
  const meterPercent = selectedBody ? gravityMeterPercent(selectedBody.gFactor) : 0;

  const handleToggleUnit = (nextUnit: WeightUnit) => {
    if (nextUnit === unit) return;
    if (parsedWeight > 0) {
      const converted =
        nextUnit === 'lb' ? parsedWeight * 2.20462 : parsedWeight / 2.20462;
      setWeightInput(converted.toFixed(1).replace(/\.0$/, ''));
    }
    setUnit(nextUnit);
  };

  return (
    <aside
      ref={containerRef}
      id="cosmic-weight-meter"
      aria-label="Cosmic weight meter"
      className={`pointer-events-auto border border-white/15 bg-[#080C17]/94 backdrop-blur-md shadow-2xl transition-all duration-200 ${
        isExpanded
          ? 'w-[315px] sm:w-[350px] max-w-[calc(100vw-1.25rem)] rounded-xl overflow-hidden'
          : 'w-[54px] sm:w-[68px] md:w-[72px] rounded-2xl overflow-visible card-interactive hover:border-emerald-400/50'
      }`}
    >
      {!isExpanded ? (
        /* Compact Minimized Right-Side Tab */
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          aria-expanded={false}
          aria-label="Expand Cosmic Weight Meter"
          title="Cosmic Weight Meter"
          className="group relative w-full py-2 sm:py-2.5 px-1 sm:px-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 text-center hover:bg-white/[0.06] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-emerald-400/30 bg-emerald-500/12 flex items-center justify-center shrink-0 group-hover:border-emerald-400/60 transition-colors">
            <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
          </span>

          <span className="text-[9px] sm:text-[9.5px] font-semibold leading-tight text-slate-200 group-hover:text-white tracking-tight">
            Weight
          </span>

          {selectedBody && selectedWeight !== null && (
            <span className="hidden sm:block text-[9px] font-mono tabular-nums text-emerald-300 leading-none truncate max-w-full">
              {formatWeight(selectedWeight)}
              {unit}
            </span>
          )}

          {/* Left-Side Hover Tooltip */}
          <span
            role="tooltip"
            className="pointer-events-none hidden md:block absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all shadow-xl"
          >
            <span className="block text-xs font-semibold text-white">Cosmic Weight Meter</span>
            <span className="block text-[10px] font-mono tabular-nums text-emerald-300 mt-0.5">
              {selectedBody && selectedWeight !== null
                ? `${selectedBody.name}: ${formatWeight(selectedWeight)} ${unit}`
                : `Earth: ${formatWeight(parsedWeight)} ${unit} · Click to open`}
            </span>
          </span>
        </button>
      ) : (
        /* Expanded Floating Weight Meter Drawer */
        <div className="p-3.5 max-h-[62vh] sm:max-h-[72vh] overflow-y-auto">
          {/* Header + Unit Selector + Minimize */}
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-white/10">
            <div className="flex items-center gap-2 min-w-0">
              <Scale className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-display text-sm font-semibold text-white truncate">
                Cosmic Weight Meter
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <div
                role="group"
                aria-label="Weight unit"
                className="inline-flex items-center p-0.5 rounded border border-white/15 bg-black/50"
              >
                {(['kg', 'lb'] as WeightUnit[]).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => handleToggleUnit(u)}
                    aria-pressed={unit === u}
                    className={`px-1.5 py-0.5 text-[10px] font-mono rounded transition-colors cursor-pointer ${
                      unit === u
                        ? 'bg-emerald-500/25 text-emerald-300'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Minimize Cosmic Weight Meter"
                className="inline-flex items-center gap-0.5 px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white border border-white/15 hover:border-white/30 rounded transition-colors cursor-pointer"
              >
                <span>Min</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Earth Weight Input + Quick Scrubber */}
          <div className="flex items-center gap-2.5 mb-3">
            <label
              htmlFor="earth-weight-input"
              className="text-[11px] font-mono text-slate-400 shrink-0"
            >
              Earth ({unit})
            </label>
            <input
              id="earth-weight-input"
              type="number"
              min={0}
              max={99999}
              step="any"
              value={weightInput}
              onChange={(e) => setWeightInput(e.target.value)}
              placeholder="70"
              className="w-20 px-2 py-1 text-xs font-mono tabular-nums text-white bg-black/60 border border-white/15 rounded focus:outline-none focus:border-emerald-400"
            />
            <input
              type="range"
              min={unit === 'kg' ? 15 : 30}
              max={unit === 'kg' ? 180 : 400}
              step={1}
              value={Math.min(
                unit === 'kg' ? 180 : 400,
                Math.max(unit === 'kg' ? 15 : 30, parsedWeight)
              )}
              onChange={(e) => setWeightInput(e.target.value)}
              aria-label="Adjust Earth weight slider"
              className="flex-1 h-1.5 accent-emerald-400 bg-white/15 rounded-full cursor-pointer"
            />
          </div>

          {/* Calibrated Gravity Meter Readout (Revealed only after clicking a cosmic body name) */}
          <div className="mb-3 p-3 rounded-lg bg-white/[0.03] border border-white/10 min-h-[104px] flex flex-col justify-between">
            {selectedBody && selectedWeight !== null ? (
              <>
                <div className="flex items-baseline justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-mono text-slate-400">
                      Measured Weight On
                    </div>
                    <div className="font-display text-base font-semibold text-white">
                      {selectedBody.name}
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-right">
                    <span className="text-2xl font-semibold text-emerald-300">
                      {formatWeight(selectedWeight)}
                    </span>
                    <span className="text-xs text-slate-400 ml-1">{unit}</span>
                  </div>
                </div>

                {/* Calibrated Horizontal Meter Bar with 1.0g Earth Baseline */}
                <div className="mt-2">
                  <div className="relative h-2 bg-white/[0.08] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${meterPercent}%`,
                        backgroundColor: selectedBody.barColor,
                      }}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-0 bottom-0 w-0.5 bg-white/60"
                      style={{ left: '34%' }}
                    />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span>{selectedBody.surfaceGravityMs2.toFixed(2)} m/s²</span>
                    <span>{selectedBody.gFactor.toFixed(2)}× Earth gravity</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 mt-1.5 leading-snug">
                  {selectedBody.note}
                </p>
              </>
            ) : (
              <div className="my-auto py-1.5 text-center">
                <div className="font-display text-sm font-medium text-slate-200">
                  Select a cosmic body below
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Click any world name to reveal your measured weight and gravity pull.
                </p>
              </div>
            )}
          </div>

          {/* Clickable Cosmic Body Names Only (weights stay hidden until clicked) */}
          <div>
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
              <span>Choose Cosmic Body</span>
              {selectedBody && (
                <button
                  type="button"
                  onClick={() => setSelectedBodyId(null)}
                  className="text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {CELESTIAL_BODIES.map((body) => {
                const isSelected = body.id === selectedBodyId;
                return (
                  <button
                    key={body.id}
                    type="button"
                    onClick={() => setSelectedBodyId(body.id)}
                    aria-pressed={isSelected}
                    className={`px-2 py-1.5 rounded-lg border text-xs font-medium transition-colors text-center whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      isSelected
                        ? 'border-emerald-400/70 bg-emerald-500/15 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-300 hover:text-white hover:border-white/25 hover:bg-white/[0.06]'
                    }`}
                  >
                    {body.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
