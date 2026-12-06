import { Compass, Globe, Moon, Orbit, Sparkles, Telescope, type LucideIcon } from 'lucide-react';
import { ROUTES } from '../lib/routes';

export type ObservatoryRouteKind =
  | 'explore'
  | 'sky-tonight'
  | 'star-map'
  | 'iss-live'
  | 'moon-phase';

export type InteractiveLabTab = 'planets' | 'kids';

interface ObservatoryRailLink {
  id: ObservatoryRouteKind;
  shortLabel: string;
  mobileLabel: string;
  fullLabel: string;
  hint: string;
  href: string;
  icon: LucideIcon;
}

const OBSERVATORY_PAGE_LINKS: ObservatoryRailLink[] = [
  {
    id: 'sky-tonight',
    shortLabel: 'Sky Tonight',
    mobileLabel: 'Sky',
    fullLabel: 'Stargazing & Sky Tonight',
    hint: 'Dynamic location & date/time scrubber',
    href: ROUTES.skyTonight,
    icon: Telescope,
  },
  {
    id: 'star-map',
    shortLabel: 'Star Map',
    mobileLabel: 'Stars',
    fullLabel: 'Interactive Star Map',
    hint: 'Open full-page sky dome',
    href: ROUTES.starMap,
    icon: Compass,
  },
  {
    id: 'iss-live',
    shortLabel: 'ISS Live',
    mobileLabel: 'ISS',
    fullLabel: 'ISS Live Tracking',
    hint: 'Open live orbital tracker page',
    href: ROUTES.issLive,
    icon: Globe,
  },
  {
    id: 'moon-phase',
    shortLabel: 'Moon Live',
    mobileLabel: 'Moon',
    fullLabel: 'Moon Phase Live',
    hint: 'Open live lunar phase page',
    href: ROUTES.moonPhase,
    icon: Moon,
  },
];

interface ObservatoryQuickRailProps {
  currentRouteKind: ObservatoryRouteKind;
  activeLabTab: InteractiveLabTab;
  onSelectLabTab: (tab: InteractiveLabTab) => void;
}

/**
 * Responsive floating observatory navigation:
 * - Desktop (md+): Slim fixed vertical column floating along the left viewport edge.
 * - Mobile (<md): Thumb-friendly fixed bottom dock so page content retains 100% width.
 */
export function ObservatoryQuickRail({
  currentRouteKind,
  activeLabTab,
  onSelectLabTab,
}: ObservatoryQuickRailProps) {
  const isExplore = currentRouteKind === 'explore';

  const scrollToLab = (tab: InteractiveLabTab) => {
    onSelectLabTab(tab);
    document.getElementById('interactive-lab')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      {/* Desktop: Slim Floating Vertical Left Rail */}
      <aside
        aria-label="Live Sky & Interactive Space Lab quick rail"
        className="hidden md:block fixed left-2.5 lg:left-3 top-1/2 -translate-y-1/2 z-30 w-[68px] lg:w-[72px]"
      >
        <nav
          aria-label="Live observatory pages and space tools"
          className="flex flex-col gap-1.5 p-1.5 rounded-2xl border border-white/15 bg-[#080C17]/95 backdrop-blur-md shadow-2xl"
        >
          {OBSERVATORY_PAGE_LINKS.map((item) => {
            const Icon = item.icon;
            const active = currentRouteKind === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                aria-label={item.fullLabel}
                title={item.fullLabel}
                className={`group relative w-full py-2.5 px-1 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                  active
                    ? 'bg-white text-slate-950 border-white shadow-sm'
                    : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/15 hover:-translate-y-0.5'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[9.5px] font-semibold leading-tight text-center tracking-tight">
                  {item.shortLabel}
                </span>

                <span
                  role="tooltip"
                  className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-xl"
                >
                  <span className="block text-xs font-semibold text-white">{item.fullLabel}</span>
                  <span className="block text-[10px] text-slate-400">{item.hint}</span>
                </span>
              </a>
            );
          })}

          <div className="my-0.5 border-t border-white/10" aria-hidden="true" />

          {isExplore ? (
            <button
              type="button"
              aria-pressed={activeLabTab === 'planets'}
              aria-label="Planet Guide"
              title="Planet Guide"
              onClick={() => scrollToLab('planets')}
              className={`group relative w-full py-2.5 px-1 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                activeLabTab === 'planets'
                  ? 'bg-white text-slate-950 border-white shadow-sm'
                  : 'border-transparent text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/15 hover:-translate-y-0.5'
              }`}
            >
              <Orbit className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] font-semibold leading-tight text-center tracking-tight">
                Planets
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-xl"
              >
                <span className="block text-xs font-semibold text-white">Planet Guide</span>
                <span className="block text-[10px] text-slate-400">Compare all 8 planets</span>
              </span>
            </button>
          ) : (
            <a
              href={`${ROUTES.explore}#interactive-lab`}
              aria-label="Planet Guide"
              title="Planet Guide"
              className="group relative w-full py-2.5 px-1 rounded-xl border border-transparent text-slate-300 hover:text-white hover:bg-white/[0.08] hover:border-white/15 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Orbit className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] font-semibold leading-tight text-center tracking-tight">
                Planets
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-xl"
              >
                <span className="block text-xs font-semibold text-white">Planet Guide</span>
                <span className="block text-[10px] text-slate-400">Compare all 8 planets</span>
              </span>
            </a>
          )}

          {isExplore ? (
            <button
              type="button"
              aria-pressed={activeLabTab === 'kids'}
              aria-label="Kids Space Club"
              title="Kids Space Club"
              onClick={() => scrollToLab('kids')}
              className={`group relative w-full py-2.5 px-1 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                activeLabTab === 'kids'
                  ? 'bg-amber-300 text-slate-950 border-amber-300 shadow-sm'
                  : 'border-transparent text-amber-200 hover:bg-amber-400/15 hover:border-amber-300/35 hover:-translate-y-0.5'
              }`}
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] font-semibold leading-tight text-center tracking-tight">
                Space Club
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-xl"
              >
                <span className="block text-xs font-semibold text-white">Kids Space Club</span>
                <span className="block text-[10px] text-slate-400">Cartoon comics &amp; quiz</span>
              </span>
            </button>
          ) : (
            <a
              href={ROUTES.spaceClub}
              aria-label="Kids Space Club"
              title="Kids Space Club"
              className="group relative w-full py-2.5 px-1 rounded-xl border border-transparent text-amber-200 hover:bg-amber-400/15 hover:border-amber-300/35 hover:-translate-y-0.5 transition-all duration-200 flex flex-col items-center justify-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span className="text-[9.5px] font-semibold leading-tight text-center tracking-tight">
                Space Club
              </span>
              <span
                role="tooltip"
                className="pointer-events-none absolute left-full ml-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg border border-white/15 bg-[#080C17]/98 text-left whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-200 shadow-xl"
              >
                <span className="block text-xs font-semibold text-white">Kids Space Club</span>
                <span className="block text-[10px] text-slate-400">Cartoon comics &amp; quiz</span>
              </span>
            </a>
          )}
        </nav>
      </aside>

      {/* Mobile (< md): Ergonomic Bottom Observatory Bar (Unlocks 100% Content Width) */}
      <nav
        aria-label="Mobile live observatory quick bar"
        className="md:hidden fixed bottom-2 inset-x-2 z-30 rounded-2xl border border-white/15 bg-[#080C17]/96 backdrop-blur-md shadow-2xl px-1.5 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1">
          {OBSERVATORY_PAGE_LINKS.map((item) => {
            const Icon = item.icon;
            const active = currentRouteKind === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                  active
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[10px] font-medium leading-tight tracking-tight truncate">
                  {item.mobileLabel}
                </span>
              </a>
            );
          })}

          {isExplore ? (
            <button
              type="button"
              onClick={() => scrollToLab('planets')}
              className="py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors active:scale-95 cursor-pointer"
            >
              <Orbit className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-medium leading-tight tracking-tight truncate">
                Planets
              </span>
            </button>
          ) : (
            <a
              href={`${ROUTES.explore}#interactive-lab`}
              className="py-1.5 px-1 rounded-xl flex flex-col items-center justify-center gap-0.5 text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors active:scale-95"
            >
              <Orbit className="w-4 h-4 shrink-0" />
              <span className="text-[10px] font-medium leading-tight tracking-tight truncate">
                Planets
              </span>
            </a>
          )}
        </div>
      </nav>
    </>
  );
}
