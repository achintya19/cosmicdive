import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Compass,
  Globe,
  Moon,
  Orbit,
  Sparkles,
  Telescope,
} from 'lucide-react';
import {
  GALLERY_PLATES,
  NAV_CATEGORIES,
  SPACE_IMAGES,
  SPACE_TOPICS,
  UPCOMING_EVENTS,
  type CategoryId,
  type GalleryPlate,
} from '../../data/spaceData';
import type { GlobalSearchItem } from '../../lib/globalSearch';
import { ROUTES } from '../../lib/routes';
import { KidsSpaceCartoonSection } from '../KidsSpaceCartoonSection';
import { MissionsCatalog } from '../MissionsCatalog';
import { RevealOnScroll } from '../MotionPrimitives';
import type { InteractiveLabTab } from '../ObservatoryQuickRail';
import { ResilientImage } from '../ResilientImage';
import { SolarSystemExplorer } from '../SolarSystemExplorer';
import { TopicDiagram } from '../TopicDiagram';
import { UniverseOriginIcon } from '../UniverseOriginIcon';
import { ExploreGlobalSearch } from './ExploreGlobalSearch';

type ArticleFilter = 'highlights' | CategoryId | 'all';

const SHOWCASE_PORTALS: {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
}[] = [
  {
    id: 'portal-solar',
    title: 'Solar System',
    subtitle: 'Planets, ocean moons, rings & small bodies',
    image: SPACE_IMAGES.saturnRings,
    href: ROUTES.category('solar-system'),
  },
  {
    id: 'portal-universe',
    title: 'Deep Universe',
    subtitle: 'Black holes, nebulae, exoplanets & cosmology',
    image: SPACE_IMAGES.heroNebula,
    href: ROUTES.category('deep-universe'),
  },
  {
    id: 'portal-3d-solar',
    title: '3D Solar System',
    subtitle: 'Interactive 3D orbits & planet fly-tos',
    image: SPACE_IMAGES.jupiterStorms,
    href: ROUTES.solarSystem3D,
  },
  {
    id: 'portal-missions',
    title: 'Planetary Missions',
    subtitle: 'Apollo, Artemis, Voyager, Parker & Mars probes',
    image: SPACE_IMAGES.marsRover,
    href: ROUTES.category('missions'),
  },
  {
    id: 'portal-observatories',
    title: 'Space Observatories',
    subtitle: 'Webb, Hubble, Gaia, Chandra & EHT arrays',
    image: SPACE_IMAGES.deepTelescope,
    href: ROUTES.category('observatories'),
  },
  {
    id: 'portal-human',
    title: 'Human Spaceflight',
    subtitle: 'Moonwalks, ISS, Lunar Gateway & heavy rockets',
    image: SPACE_IMAGES.astronautSpacewalk,
    href: ROUTES.category('human-spaceflight'),
  },
];

// Curated starter set (one standout article from each major discipline) so users never face a 28-card wall
const HIGHLIGHT_TOPIC_IDS = new Set([
  'saturn-ring-dynamics',
  'black-holes-relativity',
  'apollo-lunar-program',
  'webb-infrared-observatory',
  'international-space-station',
  'exoplanets-habitability',
]);

interface ExplorePageProps {
  activeLabTab: InteractiveLabTab;
  onSelectLabTab: (tab: InteractiveLabTab) => void;
  onOpenSchedule: () => void;
  onInspectPlate: (plate: GalleryPlate) => void;
}

export function ExplorePage({
  activeLabTab,
  onSelectLabTab,
  onOpenSchedule,
  onInspectPlate,
}: ExplorePageProps) {
  const [articleFilter, setArticleFilter] = useState<ArticleFilter>('highlights');
  const [showAllPlates, setShowAllPlates] = useState<boolean>(false);
  const labScrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (labScrollTimerRef.current !== null) {
        window.clearTimeout(labScrollTimerRef.current);
      }
    };
  }, []);

  const handleSearchAction = (item: GlobalSearchItem) => {
    const action = item.action;
    if (action.type === 'open-plate') {
      const plate = GALLERY_PLATES.find((p) => p.id === action.plateId);
      if (plate) onInspectPlate(plate);
      return;
    }
    if (action.type === 'open-schedule') {
      onOpenSchedule();
      return;
    }
    if (action.type === 'focus-lab') {
      if (action.lab === 'starmap') {
        window.location.href = ROUTES.starMap;
        return;
      }
      if (action.lab === 'live') {
        window.location.href = ROUTES.issLive;
        return;
      }
      onSelectLabTab(action.lab);
      if (labScrollTimerRef.current !== null) {
        window.clearTimeout(labScrollTimerRef.current);
      }
      labScrollTimerRef.current = window.setTimeout(() => {
        document
          .getElementById('interactive-lab')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const visibleArticles = useMemo(() => {
    if (articleFilter === 'highlights') {
      return SPACE_TOPICS.filter((t) => HIGHLIGHT_TOPIC_IDS.has(t.id));
    }
    if (articleFilter === 'all') {
      return SPACE_TOPICS;
    }
    return SPACE_TOPICS.filter((t) => t.categoryId === articleFilter);
  }, [articleFilter]);

  const visiblePlates = showAllPlates ? GALLERY_PLATES : GALLERY_PLATES.slice(0, 4);

  return (
    <>
      {/* 1. Primary Destinations + Instant Search */}
      <section
        aria-labelledby="explore-portals-heading"
        className="pt-10 sm:pt-12 pb-12 border-b border-white/10 bg-[#070A12]/78"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ExploreGlobalSearch onAction={handleSearchAction} />

          {/* 6 High-Priority Visual Destination Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SHOWCASE_PORTALS.map((portal, idx) => (
              <RevealOnScroll key={portal.id} delayMs={idx * 45} distancePx={16}>
                <a
                  href={portal.href}
                  className="card-interactive group h-full overflow-hidden rounded-xl border border-white/12 hover:border-emerald-400/60 bg-[#0D1220]/95 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <div className="relative h-24 w-full overflow-hidden bg-black">
                    <ResilientImage
                      src={portal.image}
                      alt={portal.title}
                      fallbackTitle={portal.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1220]/80 via-transparent to-transparent" />
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="font-display text-base font-semibold text-white group-hover:text-emerald-300 transition-colors truncate">
                        {portal.title}
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5 truncate">{portal.subtitle}</p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>

          {/* Special Interactive Guides */}
          <RevealOnScroll delayMs={120} distancePx={16}>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href={ROUTES.universeOrigin}
                className="card-interactive group p-4 rounded-xl border border-emerald-400/30 hover:border-emerald-400/70 bg-emerald-500/[0.06] hover:bg-emerald-500/[0.11] flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <UniverseOriginIcon className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-white group-hover:text-emerald-200 truncate">
                      Origin of the Universe
                    </div>
                    <p className="text-xs text-slate-300 truncate mt-0.5">
                      Big Bang timeline &amp; 6 theories
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={ROUTES.celestialBodies}
                className="card-interactive group p-4 rounded-xl border border-sky-400/30 hover:border-sky-300/70 bg-sky-500/[0.06] hover:bg-sky-500/[0.11] flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-sky-500/15 border border-sky-400/40 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Orbit className="w-4 h-4 text-sky-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-white group-hover:text-sky-200 truncate">
                      Celestial Bodies
                    </div>
                    <p className="text-xs text-sky-100/75 truncate mt-0.5">
                      12 cosmic types with photos
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={ROUTES.spaceClub}
                className="card-interactive group p-4 rounded-xl border border-amber-300/30 hover:border-amber-300/70 bg-amber-400/[0.06] hover:bg-amber-400/[0.11] flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-amber-400/15 border border-amber-300/35 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-amber-100 group-hover:text-white truncate">
                      Junior Space Club
                    </div>
                    <p className="text-xs text-amber-200/75 truncate mt-0.5">
                      Cartoon planets, comics &amp; quiz
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-amber-300 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={ROUTES.timeline}
                className="card-interactive group p-4 rounded-xl border border-white/12 hover:border-emerald-400/55 bg-white/[0.03] hover:bg-white/[0.06] flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Calendar className="w-4 h-4 text-slate-200" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display text-sm font-semibold text-white group-hover:text-emerald-200 truncate">
                      Spaceflight Timeline
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      1957–2030s space milestones
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 2. Live Observatory Pages & Interactive Space Lab */}
      <section
        id="interactive-lab"
        aria-labelledby="interactive-lab-heading"
        className="py-12 sm:py-16 border-b border-white/10 scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealOnScroll distancePx={16}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2
                  id="interactive-lab-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold text-white"
                >
                  Live Sky Observatories &amp; Space Lab
                </h2>
                <p className="text-sm text-slate-400 mt-1.5">
                  Open Stargazing &amp; Sky Tonight, Star Map, ISS Live Tracking, or Moon Phase
                  Live in their own dedicated pages, or compare planets right below.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Dedicated Separate Page Launchers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <RevealOnScroll delayMs={0} distancePx={16}>
              <a
                href={ROUTES.skyTonight}
                className="card-interactive group h-full p-5 rounded-xl border border-emerald-400/35 hover:border-emerald-300/75 bg-[#08151A]/94 hover:bg-[#0B2027] flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Telescope className="w-5 h-5 text-emerald-300" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
                    <span>Open Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-emerald-200 transition-colors">
                    Sky Tonight
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Dynamic GPS/city stargazing planner with 24h date-time scrubber, twilight
                    curve, planets &amp; meteors.
                  </p>
                </div>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delayMs={55} distancePx={16}>
              <a
                href={ROUTES.starMap}
                className="card-interactive group h-full p-5 rounded-xl border border-sky-400/30 hover:border-sky-300/75 bg-[#0A1120]/92 hover:bg-[#0D172B] flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/15 border border-sky-400/35 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Compass className="w-5 h-5 text-sky-300" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-300">
                    <span>Open Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-sky-200 transition-colors">
                    Interactive Star Map
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    High-detail 60fps sky dome with Milky Way dust lanes, 14 Messier objects, live
                    planets &amp; constellations.
                  </p>
                </div>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delayMs={110} distancePx={16}>
              <a
                href={ROUTES.issLive}
                className="card-interactive group h-full p-5 rounded-xl border border-teal-400/30 hover:border-teal-300/75 bg-[#09131D]/92 hover:bg-[#0C1C28] flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-500/15 border border-teal-400/35 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Globe className="w-5 h-5 text-teal-300" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-teal-300">
                    <span>Open Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-teal-200 transition-colors">
                    ISS Live Tracking
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Real-time International Space Station world ground track, altitude, velocity,
                    daylight terminator &amp; overflight.
                  </p>
                </div>
              </a>
            </RevealOnScroll>

            <RevealOnScroll delayMs={165} distancePx={16}>
              <a
                href={ROUTES.moonPhase}
                className="card-interactive group h-full p-5 rounded-xl border border-amber-300/30 hover:border-amber-300/75 bg-[#12111C]/92 hover:bg-[#191627] flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-400/15 border border-amber-300/35 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <Moon className="w-5 h-5 text-amber-300" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-300">
                    <span>Open Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white group-hover:text-amber-200 transition-colors">
                    Moon Phase Live
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Live high-resolution shaded lunar disc, illumination %, lunar age, Earth–Moon
                    distance &amp; 29.5-day scrubber.
                  </p>
                </div>
              </a>
            </RevealOnScroll>
          </div>

          {/* In-Page Lab Switcher: Planet Guide & Kids Space Club */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div
              role="tablist"
              aria-label="In-page interactive workspace"
              className="inline-flex items-center gap-1.5 p-1 rounded-lg border border-white/12 bg-[#080C17]/90"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeLabTab === 'planets'}
                onClick={() => onSelectLabTab('planets')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeLabTab === 'planets'
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Orbit className="w-3.5 h-3.5" />
                <span>Planet Guide</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeLabTab === 'kids'}
                onClick={() => onSelectLabTab('kids')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeLabTab === 'kids'
                    ? 'bg-amber-300 text-slate-950 font-semibold'
                    : 'text-amber-200/85 hover:text-amber-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Kids Space Club</span>
              </button>
            </div>
          </div>

          {/* Full-Width Active Interactive Workspace Stage */}
          <div className="w-full rounded-xl border border-white/10 bg-[#070B14]/65 overflow-hidden">
            {activeLabTab === 'planets' && <SolarSystemExplorer />}
            {activeLabTab === 'kids' && <KidsSpaceCartoonSection />}
          </div>
        </div>
      </section>

      {/* 2.5 Space Missions Directory Section */}
      <MissionsCatalog variant="section" />

      {/* 3. Curated Featured Articles */}
      <section
        id="topics-explorer"
        aria-labelledby="topics-heading"
        className="py-12 sm:py-16 border-b border-white/10 bg-[#070A12]/78"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <h2
                id="topics-heading"
                className="font-display text-2xl sm:text-3xl font-semibold text-white"
              >
                Featured Articles
              </h2>
              <p className="text-sm text-slate-400 mt-1.5">
                Hand-picked starting reads — choose a category to narrow down.
              </p>
            </div>

            {articleFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setArticleFilter('all')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Show all {SPACE_TOPICS.length} articles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2 mb-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={articleFilter === 'highlights'}
              onClick={() => setArticleFilter('highlights')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                articleFilter === 'highlights'
                  ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                  : 'border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              Highlights (6)
            </button>

            {NAV_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={articleFilter === cat.id}
                onClick={() => setArticleFilter(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  articleFilter === cat.id
                    ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                    : 'border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                {cat.label}
              </button>
            ))}

            {articleFilter === 'all' && (
              <button
                type="button"
                onClick={() => setArticleFilter('highlights')}
                className="px-3.5 py-2 text-xs font-medium rounded-lg border border-white/15 text-slate-300 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                Show fewer
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleArticles.map((topic, idx) => (
              <RevealOnScroll key={topic.id} delayMs={Math.min(idx, 5) * 45} distancePx={16}>
                <a
                  href={ROUTES.topic(topic.id)}
                  className="card-interactive group h-full rounded-xl overflow-hidden border border-white/10 hover:border-emerald-400/55 bg-[#0B101D]/92 flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <div>
                    {topic.image ? (
                      <div className="relative h-24 overflow-hidden border-b border-white/10 bg-black">
                        <ResilientImage
                          src={topic.image}
                          alt={topic.title}
                          fallbackTitle={topic.title}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                        />
                      </div>
                    ) : (
                      <TopicDiagram
                        type={topic.diagramType ?? 'orbit'}
                        coordinates={topic.coordinates}
                      />
                    )}

                    <div className="p-5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="text-emerald-400 font-medium">{topic.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{topic.readTime}</span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-white group-hover:text-emerald-200 transition-colors mt-2 leading-snug">
                        {topic.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed line-clamp-2">
                        {topic.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400 truncate">{topic.subTopicLabel}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-400 shrink-0 ml-2">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compact Space Photo Archive & Next Launches */}
      <section
        id="observatory-archive"
        aria-labelledby="archive-heading"
        className="py-12 sm:py-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2
                  id="archive-heading"
                  className="font-display text-2xl font-semibold text-white"
                >
                  Deep-Space Photography
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Select any photograph to view full resolution and details.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllPlates((prev) => !prev)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {showAllPlates
                    ? 'Show fewer photos'
                    : `View all ${GALLERY_PLATES.length} photos`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visiblePlates.map((plate, idx) => (
                <RevealOnScroll key={plate.id} delayMs={Math.min(idx, 3) * 45} distancePx={16}>
                  <button
                    type="button"
                    onClick={() => onInspectPlate(plate)}
                    className="card-interactive group w-full text-left rounded-xl overflow-hidden border border-white/10 hover:border-emerald-400/55 bg-[#0B101D]/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <div className="relative h-28 overflow-hidden bg-black">
                      <ResilientImage
                        src={plate.image}
                        alt={plate.title}
                        fallbackTitle={plate.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    </div>
                    <div className="p-3.5">
                      <div className="text-[11px] text-slate-400 truncate">{plate.subject}</div>
                      <h3 className="font-display text-sm font-semibold text-white group-hover:text-emerald-200 transition-colors mt-1 truncate">
                        {plate.title}
                      </h3>
                    </div>
                  </button>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="pt-10 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-white">
                  Next Launches &amp; Sky Events
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Upcoming missions and astronomical highlights on the calendar.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSchedule}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/35 bg-[#0B101D]/90 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Full Launch Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0B101D]/90 divide-y divide-white/10 overflow-hidden">
              {UPCOMING_EVENTS.slice(0, 3).map((evt) => (
                <div
                  key={evt.id}
                  className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center hover:bg-white/[0.02] transition-colors"
                >
                  <div className="md:col-span-3 font-mono tabular-nums">
                    <div className="text-sm font-medium text-white">{evt.date}</div>
                    <div className="text-xs text-slate-400">{evt.windowUtc}</div>
                  </div>
                  <div className="md:col-span-6">
                    <div className="text-xs text-emerald-400">
                      {evt.category} · {evt.agency}
                    </div>
                    <div className="font-display text-base font-medium text-white mt-0.5">
                      {evt.title}
                    </div>
                  </div>
                  <div className="md:col-span-3 md:text-right text-xs text-slate-400">
                    {evt.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
