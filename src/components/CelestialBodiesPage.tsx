import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Search, X } from 'lucide-react';
import {
  CELESTIAL_BODY_TYPES,
  CELESTIAL_GROUPS,
  type CelestialGroupId,
} from '../data/celestialBodiesData';
import type { GalleryPlate } from '../data/spaceData';
import { ROUTES } from '../lib/routes';
import { ResilientImage } from './ResilientImage';
import { ParallaxLayer, RevealOnScroll } from './MotionPrimitives';

interface CelestialBodiesPageProps {
  onInspectPlate: (plate: GalleryPlate) => void;
}

export function CelestialBodiesPage({ onInspectPlate }: CelestialBodiesPageProps) {
  const [activeGroup, setActiveGroup] = useState<'all' | CelestialGroupId>('all');
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });

  const filteredBodies = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CELESTIAL_BODY_TYPES.filter((item) => {
      if (activeGroup !== 'all' && item.group !== activeGroup) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.brief.toLowerCase().includes(query) ||
        item.examples.toLowerCase().includes(query) ||
        item.groupLabel.toLowerCase().includes(query)
      );
    });
  }, [activeGroup, searchQuery]);

  return (
    <div className="pb-20">
      {/* Simple Top Breadcrumb */}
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
            <span className="text-sky-300 font-medium">Celestial Bodies</span>
          </div>

          <span className="text-slate-400 font-mono tabular-nums">
            {CELESTIAL_BODY_TYPES.length} Cosmic Classes
          </span>
        </div>
      </div>

      {/* Focused, Airy Header + Category Filters */}
      <header className="pt-10 pb-8 border-b border-white/10 bg-[#070A12]/75">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ParallaxLayer speed={-0.03} maxOffsetPx={12}>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
              <div className="max-w-2xl">
                <h1
                  className="font-display font-semibold text-white leading-[1.12]"
                  style={{ fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)', textWrap: 'balance' }}
                >
                  Types of Celestial Bodies in the Universe
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                  A clear, visual field guide to every major kind of natural object in space—from
                  icy moons and comets to stars, pulsars, black holes, and galaxies.
                </p>
              </div>

            <div className="relative w-full md:w-72 shrink-0">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stars, comets, quasars..."
                aria-label="Filter celestial body types"
                className="w-full pl-10 pr-9 py-2 text-sm text-slate-100 placeholder:text-slate-500 bg-[#0B101D] border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-sky-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            </div>
          </ParallaxLayer>

          {/* Clean Group Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter celestial bodies by family"
            className="mt-6 flex flex-wrap items-center gap-2"
          >
            {CELESTIAL_GROUPS.map((group) => {
              const active = activeGroup === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-sky-300 text-slate-950 border-sky-300 font-semibold'
                      : 'border-white/12 bg-[#0B101D]/90 text-slate-300 hover:text-white hover:border-white/25'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Visual Field Guide Cards */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {filteredBodies.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0B101D]/90 p-12 text-center">
            <p className="font-display text-lg font-medium text-white">
              No celestial body types matched your filter
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveGroup('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-semibold text-slate-950 bg-sky-300 hover:bg-sky-200 rounded-lg transition-colors cursor-pointer"
            >
              Show all 12 types
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBodies.map((body, idx) => (
              <RevealOnScroll key={body.id} delayMs={Math.min(idx, 5) * 45} distancePx={16}>
                <article className="card-interactive h-full rounded-xl overflow-hidden border border-white/12 bg-[#0B101D]/94 flex flex-col justify-between hover:border-sky-300/60">
                  <div>
                    {/* Crisp Visual Portrait with Click-to-Zoom Lightbox */}
                    <button
                      type="button"
                      onClick={() =>
                        onInspectPlate({
                          id: `celestial-${body.id}`,
                          title: body.name,
                          subject: body.groupLabel,
                          instrument: `Examples: ${body.examples}`,
                          wavelength: body.typicalScale,
                          coordinates: body.groupLabel,
                          dateCaptured: 'Cosmic Field Guide',
                          image: body.image,
                          description: `${body.imageCaption} ${body.standoutFact}`,
                        })
                      }
                      className="group relative block w-full h-36 overflow-hidden border-b border-white/10 bg-black text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                      aria-label={`Inspect full resolution image of ${body.name}`}
                    >
                      <ResilientImage
                        src={body.image}
                        alt={body.name}
                        fallbackTitle={body.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 right-10 text-[11px] font-mono tabular-nums text-slate-200 truncate">
                        {body.typicalScale}
                      </span>
                      <span className="absolute bottom-2 right-2.5 w-7 h-7 rounded-md bg-black/70 border border-white/15 inline-flex items-center justify-center text-slate-200 group-hover:text-sky-300 group-hover:border-sky-300/50 transition-colors">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    {/* Brief, Plain-English Description */}
                    <div className="p-5 space-y-3">
                      <div>
                        <div className="text-xs text-sky-300 font-medium">{body.groupLabel}</div>
                        <h2 className="font-display text-xl font-semibold text-white mt-1 leading-snug">
                          {body.name}
                        </h2>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {body.brief}
                      </p>

                      <div className="pt-2.5 border-t border-white/10 space-y-1.5 text-xs">
                        <div>
                          <span className="text-slate-400">Examples: </span>
                          <span className="text-slate-200">{body.examples}</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed">{body.standoutFact}</p>
                      </div>
                    </div>
                  </div>

                  {/* Clean Footer Link */}
                  <div className="px-5 py-3.5 border-t border-white/10 bg-[#070B14]/70 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Learn more</span>
                    <a
                      href={body.learnMoreHref}
                      className="inline-flex items-center gap-1 font-medium text-sky-300 hover:text-sky-200 transition-colors"
                    >
                      <span>{body.learnMoreLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        )}

        {/* Calm Cross-Links Back to Companion Guides */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
          <a
            href={ROUTES.universeOrigin}
            className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors"
          >
            <span>Explore Origin of the Universe</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={ROUTES.solarSystem3D}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <span>3D Solar System</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={ROUTES.spaceClub}
              className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
            >
              <span>Junior Space Club</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
