import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { CategoryId } from '../data/spaceData';
import { ROUTES } from '../lib/routes';
import { useDismissibleLayer } from '../hooks/useDismissibleLayer';
import { UniverseOriginIcon } from './UniverseOriginIcon';
import { MissionsDropdownMenu, TopicsDropdownMenu } from './header/HeaderDesktopMenus';
import { HeaderMobileDrawer } from './header/HeaderMobileDrawer';
import type { MissionDropdownGroupId } from './header/missionDropdownData';

export type ActivePage =
  | 'home'
  | 'explore'
  | 'sky-tonight'
  | 'star-map'
  | 'iss-live'
  | 'moon-phase'
  | 'solar-system-3d'
  | 'space-club'
  | 'universe-origin'
  | 'celestial-bodies'
  | 'missions'
  | 'category'
  | 'chronicle'
  | 'topic';

interface HeaderProps {
  activePage: ActivePage;
  activeCategory: CategoryId | 'all';
  onOpenSchedule: () => void;
}

type DesktopMenu = 'missions' | 'topics' | null;

export function Header({ activePage, activeCategory, onOpenSchedule }: HeaderProps) {
  const [openMenu, setOpenMenu] = useState<DesktopMenu>(null);
  const [hoveredCatId, setHoveredCatId] = useState<CategoryId>(
    activeCategory !== 'all' ? activeCategory : 'solar-system'
  );
  const [hoveredMissionGroupId, setHoveredMissionGroupId] =
    useState<MissionDropdownGroupId>('indian-isro');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const clearPendingClose = useCallback(() => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }, []);

  // Ensure any scheduled hover-close timer is cleared on unmount
  useEffect(() => clearPendingClose, [clearPendingClose]);

  const dismissMenus = useCallback(() => {
    clearPendingClose();
    setOpenMenu(null);
    setMobileMenuOpen(false);
  }, [clearPendingClose]);

  useDismissibleLayer({
    enabled: openMenu !== null || mobileMenuOpen,
    onDismiss: dismissMenus,
    containerRef: headerRef,
  });

  const handleOpenMenu = (menu: Exclude<DesktopMenu, null>) => {
    clearPendingClose();
    setOpenMenu(menu);
  };

  const handleScheduleClose = () => {
    clearPendingClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 180);
  };

  const closeDesktopMenus = () => {
    clearPendingClose();
    setOpenMenu(null);
  };

  const isTopicsActive =
    (activePage === 'category' && activeCategory !== 'missions') ||
    activePage === 'topic' ||
    activePage === 'celestial-bodies';

  const missionsMenuOpen = openMenu === 'missions';
  const topicsMenuOpen = openMenu === 'topics';

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleScheduleClose}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#06080F]/92 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href={ROUTES.home}
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-sm"
        >
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
          >
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <path
                d="M18 0 C18 11 25 18 36 18 C25 18 18 25 18 36 C18 25 11 18 0 18 C11 18 18 11 18 0 Z"
                fill="#0B0D17"
              />
            </svg>
          </span>
          <span
            className="text-base sm:text-xl tracking-[0.06em] sm:tracking-[0.08em] text-white group-hover:text-[#D0D6F9] transition-colors"
            style={{ fontFamily: 'var(--font-editorial)' }}
          >
            CosmicDive
          </span>
        </a>

        {/* Zone 2: Clean Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-4 lg:gap-7 h-full"
        >
          <a
            href={ROUTES.explore}
            onMouseEnter={closeDesktopMenus}
            aria-current={activePage === 'explore' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'explore' ? 'text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Explore</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activePage === 'explore' ? 'bg-emerald-400 opacity-100' : 'opacity-0'
              }`}
            />
          </a>

          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => handleOpenMenu('missions')}
          >
            <button
              type="button"
              aria-expanded={missionsMenuOpen}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((prev) => (prev === 'missions' ? null : 'missions'))}
              className={`relative h-full inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white ${
                activePage === 'missions' || missionsMenuOpen
                  ? 'text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Missions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  missionsMenuOpen ? 'rotate-180 text-emerald-400' : ''
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  activePage === 'missions'
                    ? 'bg-emerald-400 opacity-100'
                    : missionsMenuOpen
                      ? 'bg-white/50 opacity-100'
                      : 'opacity-0'
                }`}
              />
            </button>
          </div>

          <div
            className="relative h-full flex items-center"
            onMouseEnter={() => handleOpenMenu('topics')}
          >
            <button
              type="button"
              aria-expanded={topicsMenuOpen}
              aria-haspopup="menu"
              onClick={() => setOpenMenu((prev) => (prev === 'topics' ? null : 'topics'))}
              className={`relative h-full inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:text-white ${
                isTopicsActive || topicsMenuOpen
                  ? 'text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <span>Topics</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-150 ${
                  topicsMenuOpen ? 'rotate-180 text-emerald-400' : ''
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                  isTopicsActive
                    ? 'bg-emerald-400 opacity-100'
                    : topicsMenuOpen
                      ? 'bg-white/50 opacity-100'
                      : 'opacity-0'
                }`}
              />
            </button>
          </div>

          <a
            href={ROUTES.solarSystem3D}
            onMouseEnter={closeDesktopMenus}
            aria-current={activePage === 'solar-system-3d' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'solar-system-3d' ? 'text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>3D Solar</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activePage === 'solar-system-3d' ? 'bg-emerald-400 opacity-100' : 'opacity-0'
              }`}
            />
          </a>

          <a
            href={ROUTES.spaceClub}
            onMouseEnter={closeDesktopMenus}
            aria-current={activePage === 'space-club' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'space-club'
                ? 'text-amber-300'
                : 'text-amber-200/90 hover:text-amber-200'
            }`}
          >
            <span>Space Club</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activePage === 'space-club' ? 'bg-amber-300 opacity-100' : 'opacity-0'
              }`}
            />
          </a>

          <a
            href={ROUTES.timeline}
            onMouseEnter={closeDesktopMenus}
            aria-current={activePage === 'chronicle' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activePage === 'chronicle' ? 'text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            <span>Timeline</span>
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 bottom-0 h-[2px] transition-opacity ${
                activePage === 'chronicle' ? 'bg-emerald-400 opacity-100' : 'opacity-0'
              }`}
            />
          </a>
        </nav>

        {/* Zone 3: Origin of Universe Icon + Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={ROUTES.universeOrigin}
            aria-label="Origin of the Universe"
            aria-current={activePage === 'universe-origin' ? 'page' : undefined}
            title="Origin of the Universe"
            className={`group relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
              activePage === 'universe-origin'
                ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                : 'border-white/20 bg-white/[0.04] text-emerald-300 hover:border-emerald-400/70 hover:bg-emerald-500/15 hover:text-emerald-200'
            }`}
          >
            <UniverseOriginIcon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
            <span
              role="tooltip"
              className="pointer-events-none absolute top-full right-0 mt-2 px-2.5 py-1 rounded-md border border-white/15 bg-[#080C16]/96 text-[11px] font-medium text-white whitespace-nowrap opacity-0 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all shadow-lg"
            >
              Origin of the Universe
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              dismissMenus();
              onOpenSchedule();
            }}
            className="px-2.5 sm:px-4 py-2 text-xs font-semibold tracking-wide text-[#0B0D17] bg-white hover:bg-[#D0D6F9] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#06080F]"
          >
            <span className="sm:hidden">Launches</span>
            <span className="hidden sm:inline">Launch Schedule</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-slate-200 hover:bg-white/5 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {missionsMenuOpen && (
        <MissionsDropdownMenu
          hoveredGroupId={hoveredMissionGroupId}
          onHoverGroup={setHoveredMissionGroupId}
          onClearPendingClose={clearPendingClose}
          onOpenSchedule={() => {
            setOpenMenu(null);
            onOpenSchedule();
          }}
        />
      )}

      {topicsMenuOpen && (
        <TopicsDropdownMenu
          activePage={activePage}
          hoveredCatId={hoveredCatId}
          onHoverCategory={setHoveredCatId}
          onClearPendingClose={clearPendingClose}
        />
      )}

      {mobileMenuOpen && <HeaderMobileDrawer activePage={activePage} />}
    </header>
  );
}
