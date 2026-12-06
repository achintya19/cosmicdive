import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Rocket } from 'lucide-react';
import {
  SPACE_MISSIONS,
  type MissionDestination,
  type MissionProgram,
  type MissionStatus,
  type SpaceMission,
} from '../data/missionsData';
import { ROUTES } from '../lib/routes';
import { ParallaxLayer, RevealOnScroll } from './MotionPrimitives';
import { MissionCard } from './missions/MissionCard';
import { MissionsFilterBar } from './missions/MissionsFilterBar';
import {
  FEATURED_SECTION_IDS,
  matchesMissionQuery,
  parseMissionUrlFilters,
  type DestinationFilter,
  type MissionSort,
  type ProgramFilter,
  type StatusFilter,
} from './missions/missionHelpers';

interface MissionsCatalogProps {
  /** 'page' renders the standalone /missions/ page with header; 'section' renders an embedded section for /explore/ */
  variant?: 'page' | 'section';
}

export function MissionsCatalog({ variant = 'page' }: MissionsCatalogProps) {
  const [programFilter, setProgramFilter] = useState<ProgramFilter>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [destinationFilter, setDestinationFilter] = useState<DestinationFilter>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<MissionSort>('newest');
  const [showAllInSection, setShowAllInSection] = useState<boolean>(false);
  const [highlightedMissionId, setHighlightedMissionId] = useState<string | null>(null);

  // Support deep links like /missions/?program=indian&destination=mars&status=upcoming&q=Chandrayaan or /missions/?mission=chandrayaan-3
  useEffect(() => {
    if (variant !== 'page' || typeof window === 'undefined') return;
    const parsed = parseMissionUrlFilters(window.location.search);

    if (parsed.program) setProgramFilter(parsed.program);
    if (parsed.status) setStatusFilter(parsed.status);
    if (parsed.destination) setDestinationFilter(parsed.destination);
    if (parsed.query) setSearchQuery(parsed.query);

    if (!parsed.missionId) return;
    setHighlightedMissionId(parsed.missionId);
    const rafId = window.requestAnimationFrame(() => {
      document
        .getElementById(`mission-${parsed.missionId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [variant]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const { countsByProgram, countsByStatus, countsByDestination, filteredMissions } = useMemo(() => {
    const byProgram: Record<MissionProgram, number> = {
      'Indian (ISRO)': 0,
      International: 0,
    };
    const byStatus: Record<MissionStatus, number> = {
      Active: 0,
      Upcoming: 0,
      Completed: 0,
    };
    const byDestination: Record<MissionDestination, number> = {
      Moon: 0,
      Mars: 0,
      'Deep Space': 0,
      'Earth Orbit': 0,
    };
    const matched: SpaceMission[] = [];

    for (const mission of SPACE_MISSIONS) {
      if (!matchesMissionQuery(mission, normalizedQuery)) continue;

      const programOk = programFilter === 'All' || mission.program === programFilter;
      const statusOk = statusFilter === 'All' || mission.status === statusFilter;
      const destOk = destinationFilter === 'All' || mission.destination === destinationFilter;

      if (statusOk && destOk) byProgram[mission.program] += 1;
      if (programOk && destOk) byStatus[mission.status] += 1;
      if (programOk && statusOk) byDestination[mission.destination] += 1;
      if (programOk && statusOk && destOk) matched.push(mission);
    }

    matched.sort((a, b) => {
      if (sortOrder === 'oldest') return a.launchSortKey - b.launchSortKey;
      if (sortOrder === 'alpha') return a.name.localeCompare(b.name);
      return b.launchSortKey - a.launchSortKey;
    });

    return {
      countsByProgram: byProgram,
      countsByStatus: byStatus,
      countsByDestination: byDestination,
      filteredMissions: matched,
    };
  }, [programFilter, statusFilter, destinationFilter, normalizedQuery, sortOrder]);

  const isFiltered =
    programFilter !== 'All' ||
    statusFilter !== 'All' ||
    destinationFilter !== 'All' ||
    normalizedQuery.length > 0;

  const displayedMissions = useMemo(() => {
    if (variant === 'section' && !showAllInSection && !isFiltered) {
      const curated = FEATURED_SECTION_IDS.map((id) =>
        SPACE_MISSIONS.find((m) => m.id === id)
      ).filter((m): m is SpaceMission => Boolean(m));
      return curated.length === 6 ? curated : filteredMissions.slice(0, 6);
    }
    return filteredMissions;
  }, [variant, showAllInSection, isFiltered, filteredMissions]);

  const totalCounts = useMemo(
    () => ({
      indian: SPACE_MISSIONS.filter((m) => m.program === 'Indian (ISRO)').length,
      international: SPACE_MISSIONS.filter((m) => m.program === 'International').length,
      active: SPACE_MISSIONS.filter((m) => m.status === 'Active').length,
      upcoming: SPACE_MISSIONS.filter((m) => m.status === 'Upcoming').length,
      completed: SPACE_MISSIONS.filter((m) => m.status === 'Completed').length,
    }),
    []
  );

  const resetFilters = () => {
    setProgramFilter('All');
    setStatusFilter('All');
    setDestinationFilter('All');
    setSearchQuery('');
    setSortOrder('newest');
    setHighlightedMissionId(null);
  };

  const filterBarElement = (
    <MissionsFilterBar
      variant={variant}
      programFilter={programFilter}
      statusFilter={statusFilter}
      destinationFilter={destinationFilter}
      searchQuery={searchQuery}
      sortOrder={sortOrder}
      isFiltered={isFiltered}
      displayedCount={displayedMissions.length}
      matchingCount={filteredMissions.length}
      countsByProgram={countsByProgram}
      countsByStatus={countsByStatus}
      countsByDestination={countsByDestination}
      onProgramChange={setProgramFilter}
      onStatusChange={setStatusFilter}
      onDestinationChange={setDestinationFilter}
      onSearchChange={setSearchQuery}
      onSortChange={setSortOrder}
      onReset={resetFilters}
    />
  );

  const cardsGridElement =
    displayedMissions.length === 0 ? (
      <div className="rounded-xl border border-white/12 bg-[#0B101D]/92 p-10 text-center">
        <p className="font-display text-lg font-semibold text-white">
          No missions match this combination
        </p>
        <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
          Try clearing your search or selecting another program, status, or destination.
        </p>
        <button
          type="button"
          onClick={resetFilters}
          className="mt-4 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
        >
          Show all {SPACE_MISSIONS.length} missions
        </button>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {displayedMissions.map((mission, idx) => (
          <MissionCard
            key={mission.id}
            mission={mission}
            index={idx}
            defaultExpanded={highlightedMissionId === mission.id}
            isHighlighted={highlightedMissionId === mission.id}
          />
        ))}
      </div>
    );

  // Embedded Explore Section Mode
  if (variant === 'section') {
    return (
      <section
        id="missions-section"
        aria-labelledby="missions-section-heading"
        className="py-12 sm:py-16 border-b border-white/10 bg-[#060912]/80 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <RevealOnScroll distancePx={16}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2
                  id="missions-section-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold text-white"
                >
                  Indian &amp; International Space Missions
                </h2>
                <p className="text-sm text-slate-400 mt-1.5 max-w-2xl">
                  Explore ISRO flagships—Chandrayaan 1–4, Mangalyaan, Gaganyaan, and
                  Aditya-L1—alongside global missions across the Moon, Mars, Earth orbit, and deep
                  space.
                </p>
              </div>

              <a
                href={ROUTES.missions}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-emerald-300 hover:text-white border border-emerald-400/35 hover:border-emerald-400/70 bg-emerald-500/[0.08] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Missions Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </RevealOnScroll>

          {filterBarElement}
          {cardsGridElement}

          {!isFiltered && filteredMissions.length > 6 && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllInSection((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white border border-white/15 hover:border-emerald-400/50 bg-[#0B101D]/90 rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {showAllInSection
                    ? 'Show featured 6 missions'
                    : `Show all ${filteredMissions.length} missions`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>
    );
  }

  // Dedicated /missions/ Page Mode
  return (
    <div className="pb-20">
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
            <span className="text-emerald-400 font-medium">Missions</span>
          </div>

          <span className="text-slate-400 font-mono tabular-nums">
            {totalCounts.indian} ISRO · {totalCounts.international} International
          </span>
        </div>
      </div>

      <header className="pt-10 pb-8 border-b border-white/10 bg-[#070A12]/78">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ParallaxLayer speed={-0.03} maxOffsetPx={12}>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 mb-2">
                  <Rocket className="w-3.5 h-3.5" />
                  <span>Indian (ISRO) &amp; International Flight Manifest</span>
                </div>
                <h1
                  className="font-display font-semibold text-white leading-[1.1]"
                  style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.9rem)', textWrap: 'balance' }}
                >
                  Space Missions &amp; Launches
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  Inspect India’s landmark ISRO programs—Chandrayaan 1 through 4, Mangalyaan,
                  Gaganyaan, Aditya-L1, and NISAR—alongside NASA, ESA, JAXA, and CNSA missions
                  across the Moon, Mars, Earth orbit, and deep space.
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10 shrink-0 font-mono tabular-nums">
                <div>
                  <div className="text-[11px] font-sans text-slate-400">ISRO</div>
                  <div className="text-2xl font-semibold text-amber-300 mt-0.5">
                    {totalCounts.indian}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-400">Intl.</div>
                  <div className="text-2xl font-semibold text-white mt-0.5">
                    {totalCounts.international}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-400">Active</div>
                  <div className="text-2xl font-semibold text-emerald-300 mt-0.5">
                    {totalCounts.active}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-400">Upcoming</div>
                  <div className="text-2xl font-semibold text-sky-300 mt-0.5">
                    {totalCounts.upcoming}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-sans text-slate-400">Completed</div>
                  <div className="text-2xl font-semibold text-slate-300 mt-0.5">
                    {totalCounts.completed}
                  </div>
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </header>

      <section
        aria-label="Filterable space missions"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6"
      >
        {filterBarElement}
        {cardsGridElement}
      </section>
    </div>
  );
}
