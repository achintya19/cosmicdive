import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Search, X } from 'lucide-react';
import {
  GALLERY_PLATES,
  NAV_CATEGORIES,
  SPACE_TOPICS,
  type CategoryId,
  type GalleryPlate,
} from '../data/spaceData';
import { ROUTES } from '../lib/routes';
import { ResilientImage } from './ResilientImage';
import { TopicDiagram } from './TopicDiagram';
import { SolarSystemExplorer } from './SolarSystemExplorer';
import { LiveOrbitalMonitor } from './LiveOrbitalMonitor';
import { ParallaxLayer, RevealOnScroll } from './MotionPrimitives';

interface CategoryPageProps {
  categoryId: CategoryId;
  onInspectPlate: (plate: GalleryPlate) => void;
}

export function CategoryPage({ categoryId, onInspectPlate }: CategoryPageProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showCompanionTool, setShowCompanionTool] = useState<boolean>(false);

  const category = useMemo(
    () => NAV_CATEGORIES.find((c) => c.id === categoryId) ?? NAV_CATEGORIES[0],
    [categoryId]
  );

  const categoryTopics = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SPACE_TOPICS.filter((topic) => {
      if (topic.categoryId !== categoryId) return false;
      if (!query) return true;
      return (
        topic.title.toLowerCase().includes(query) ||
        topic.subtitle.toLowerCase().includes(query) ||
        topic.subTopicLabel.toLowerCase().includes(query)
      );
    });
  }, [categoryId, searchQuery]);

  const companionLabel =
    categoryId === 'solar-system'
      ? 'Interactive Planet Guide'
      : categoryId === 'human-spaceflight'
        ? 'Live ISS & Moon Tracker'
        : 'Related Deep-Space Photos';

  return (
    <div className="pb-16">
      {/* Simple Breadcrumb Bar */}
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
            <span className="text-emerald-400 font-medium">{category.label}</span>
          </div>

          <span className="text-slate-400">{category.subTopics.length} articles</span>
        </div>
      </div>

      {/* Calm Discipline Header */}
      <header className="pt-10 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ParallaxLayer speed={-0.03} maxOffsetPx={12}>
            <div className="rounded-xl overflow-hidden border border-white/12 bg-[#0B101D]/92 grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 p-6 sm:p-8">
                <h1
                  className="font-display text-3xl sm:text-4xl font-semibold text-white leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  {category.label}
                </h1>
                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed max-w-2xl">
                  {category.shortDescription}
                </p>

                {categoryId === 'solar-system' && (
                  <div className="mt-5">
                    <a
                      href={ROUTES.solarSystem3D}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors"
                    >
                      <span>Open 3D Solar System</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 p-5 lg:pl-0">
                <div className="relative h-36 lg:h-40 rounded-lg overflow-hidden bg-black border border-white/10">
                  <ResilientImage
                    src={category.featuredImage}
                    alt={category.label}
                    fallbackTitle={category.label}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </ParallaxLayer>
        </div>
      </header>

      {/* Clean Articles Grid with Simple Filter */}
      <section aria-labelledby="discipline-posts-heading" className="pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2
              id="discipline-posts-heading"
              className="font-display text-xl sm:text-2xl font-semibold text-white"
            >
              Articles in {category.label}
            </h2>

            <div className="relative w-full sm:w-72">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${category.label.toLowerCase()}...`}
                aria-label={`Filter ${category.label} articles`}
                className="w-full pl-10 pr-9 py-2 text-sm text-slate-100 placeholder:text-slate-500 bg-[#0B101D] border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {categoryTopics.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-[#0B101D]/90 p-10 text-center">
              <p className="font-display text-lg font-medium text-white">
                No matching articles found
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 text-xs font-medium text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors cursor-pointer"
              >
                Show all {category.label}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {categoryTopics.map((topic, idx) => (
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
                          <span className="text-emerald-400 font-medium">{topic.subTopicLabel}</span>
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
                      <span className="text-slate-400">{topic.date}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                        <span>Read article</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>
                </RevealOnScroll>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Optional Expandable Companion Module (Keeps Page Clean Until Requested) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-white/10">
        <button
          type="button"
          onClick={() => setShowCompanionTool((prev) => !prev)}
          aria-expanded={showCompanionTool}
          className="w-full px-5 py-4 rounded-xl border border-white/12 hover:border-emerald-400/50 bg-[#0B101D]/90 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer"
        >
          <div>
            <div className="font-display text-base font-semibold text-white">{companionLabel}</div>
            <p className="text-xs text-slate-400 mt-0.5">
              {showCompanionTool ? 'Click to hide extra tools' : 'Click to open extra interactive view'}
            </p>
          </div>
          {showCompanionTool ? (
            <ChevronUp className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          )}
        </button>

        {showCompanionTool && (
          <div className="mt-6">
            {categoryId === 'solar-system' && <SolarSystemExplorer />}
            {categoryId === 'human-spaceflight' && <LiveOrbitalMonitor />}
            {(categoryId === 'deep-universe' ||
              categoryId === 'observatories' ||
              categoryId === 'missions') && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {GALLERY_PLATES.slice(
                  categoryId === 'missions' ? 1 : categoryId === 'observatories' ? 4 : 0,
                  categoryId === 'missions' ? 5 : categoryId === 'observatories' ? 8 : 4
                ).map((plate) => (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => onInspectPlate(plate)}
                    className="card-interactive group text-left rounded-xl overflow-hidden border border-white/10 hover:border-emerald-400/55 bg-[#0B101D]/90 cursor-pointer"
                  >
                    <div className="relative h-28 overflow-hidden bg-black">
                      <ResilientImage
                        src={plate.image}
                        alt={plate.title}
                        fallbackTitle={plate.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                      />
                    </div>
                    <div className="p-3.5">
                      <div className="text-[11px] text-slate-400">{plate.subject}</div>
                      <h3 className="font-display text-sm font-semibold text-white group-hover:text-emerald-200 transition-colors mt-1">
                        {plate.title}
                      </h3>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
