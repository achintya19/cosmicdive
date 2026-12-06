import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Expand,
  GraduationCap,
  Layers,
} from 'lucide-react';
import {
  NAV_CATEGORIES,
  SPACE_TOPICS,
  type GalleryPlate,
  type SpaceTopic,
} from '../data/spaceData';
import { getTopicEnrichment } from '../data/topicEnrichments';
import { ROUTES } from '../lib/routes';
import { ResilientImage } from './ResilientImage';
import { TopicDiagram } from './TopicDiagram';

interface TopicDetailPageProps {
  topic: SpaceTopic;
  onInspectPlate: (plate: GalleryPlate) => void;
}

type ReadingTab = 'overview' | 'deep-dive' | 'gallery';

export function TopicDetailPage({ topic, onInspectPlate }: TopicDetailPageProps) {
  const [activeTab, setActiveTab] = useState<ReadingTab>('overview');

  const enrichment = getTopicEnrichment(topic.id, topic.categoryId);
  const parentCategory =
    NAV_CATEGORIES.find((cat) => cat.id === topic.categoryId) ?? NAV_CATEGORIES[0];

  const siblingTopics = parentCategory.subTopics
    .map((sub) => SPACE_TOPICS.find((item) => item.id === sub.id))
    .filter((item): item is SpaceTopic => Boolean(item));

  const relatedTopics = topic.relatedIds
    .map((id) => SPACE_TOPICS.find((item) => item.id === id))
    .filter((item): item is SpaceTopic => Boolean(item));

  const openHeroLightbox = () => {
    if (!topic.image) return;
    onInspectPlate({
      id: `hero-${topic.id}`,
      title: topic.title,
      subject: `${topic.categoryLabel} · ${topic.subTopicLabel}`,
      instrument: enrichment.academicTrack,
      wavelength: topic.date,
      coordinates: topic.coordinates,
      dateCaptured: topic.date,
      image: topic.image,
      description: topic.imageCaption ?? topic.subtitle,
    });
  };

  return (
    <article className="pb-20">
      {/* Simple Top Breadcrumb Bar */}
      <div className="border-b border-white/10 bg-[#070B14]/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-400">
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
            <a
              href={ROUTES.category(topic.categoryId)}
              className="text-slate-300 hover:text-emerald-300 transition-colors"
            >
              {topic.categoryLabel}
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <span className="text-emerald-400 font-medium">{topic.subTopicLabel}</span>
          </div>

          <span className="text-slate-400 font-mono tabular-nums">{topic.readTime}</span>
        </div>
      </div>

      {/* Focused Editorial Masthead */}
      <header className="pt-10 pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <a
                href={ROUTES.category(topic.categoryId)}
                className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors"
              >
                {topic.categoryLabel}
              </a>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{topic.date}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{topic.readTime}</span>
            </div>

            <h1
              className="font-display text-3xl sm:text-5xl font-semibold text-white mt-3 leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              {topic.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 mt-4 leading-relaxed">
              {topic.subtitle}
            </p>
          </div>

          {/* 4 Key Figures Strip */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-px rounded-xl overflow-hidden border border-white/12 bg-white/10">
            {topic.specs.map((spec) => (
              <div key={spec.label} className="bg-[#0B101D]/95 px-5 py-4">
                <div className="text-xs text-slate-400">{spec.label}</div>
                <div className="font-mono tabular-nums mt-1 flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-lg sm:text-xl font-semibold text-white">{spec.value}</span>
                  {spec.unit && (
                    <span className="text-xs text-emerald-300/90 font-medium">{spec.unit}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Framed Lead Photograph */}
          {topic.image && (
            <figure className="mt-7 max-w-3xl rounded-xl overflow-hidden border border-white/12 bg-[#070B14]">
              <div className="relative h-[190px] sm:h-[240px] w-full overflow-hidden bg-black">
                <ResilientImage
                  src={topic.image}
                  alt={topic.title}
                  fallbackTitle={topic.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={openHeroLightbox}
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#060912]/88 hover:bg-[#0D1426] border border-white/20 rounded-md transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Zoom photo</span>
                </button>
              </div>
              {topic.imageCaption && (
                <figcaption className="px-4 py-3 text-xs text-slate-300 border-t border-white/10 bg-[#080C17]">
                  {topic.imageCaption}
                </figcaption>
              )}
            </figure>
          )}
        </div>
      </header>

      {/* Main Content with Calm Tabbed Reading Modes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns: Choose Reading Depth Instead of One Massive Scroll Wall */}
          <div className="lg:col-span-8 space-y-6">
            <div
              role="tablist"
              aria-label="Article sections"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border border-white/12 bg-[#0B101D]/95"
            >
              {(
                [
                  { id: 'overview', label: 'Overview & Key Facts', icon: BookOpen },
                  { id: 'deep-dive', label: 'Deep Dive & Study Notes', icon: GraduationCap },
                  {
                    id: 'gallery',
                    label: `Photos (${enrichment.galleryImages.length})`,
                    icon: Layers,
                  },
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
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

            {/* Tab 1: Calm Readable Overview + Key Findings */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6 sm:p-8 space-y-5">
                  <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                    {topic.leadParagraph}
                  </p>
                  {topic.bodyParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6 sm:p-8">
                  <h2 className="font-display text-xl font-semibold text-white mb-4">
                    Key Takeaways
                  </h2>
                  <ol className="space-y-3">
                    {topic.keyFindings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3.5 py-2.5 border-b border-white/10 last:border-b-0"
                      >
                        <span className="font-mono tabular-nums text-sm font-semibold text-emerald-400 shrink-0 mt-0.5">
                          {idx + 1}.
                        </span>
                        <span className="text-sm text-slate-200 leading-relaxed">{finding}</span>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-5 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveTab('deep-dive')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 cursor-pointer"
                    >
                      <span>Want more detail? Open Deep Dive &amp; Study Notes</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Deep Dive Science + Study Concepts + Schematic */}
            {activeTab === 'deep-dive' && (
              <div className="space-y-6">
                <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6 sm:p-8 space-y-6">
                  <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    In-Depth Science &amp; Mission Context
                  </h2>

                  {enrichment.deepDiveSections.map((section, idx) => (
                    <div
                      key={section.heading}
                      className={idx > 0 ? 'pt-5 border-t border-white/10' : ''}
                    >
                      <h3 className="font-display text-lg font-semibold text-white">
                        {section.heading}
                      </h3>
                      <p className="text-sm sm:text-base text-slate-300 leading-relaxed mt-2">
                        {section.content}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6 sm:p-8">
                  <h2 className="font-display text-xl font-semibold text-white mb-4">
                    Key Terms &amp; Study Concepts
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {enrichment.studyConcepts.map((concept) => (
                      <div
                        key={concept.term}
                        className="p-4 rounded-lg border border-white/10 bg-[#070B14]"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-sm font-semibold text-white">
                            {concept.term}
                          </h3>
                          {concept.formulaOrTag && (
                            <span className="font-mono tabular-nums text-[11px] text-emerald-300">
                              {concept.formulaOrTag}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed mt-2">
                          {concept.explanation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 overflow-hidden">
                  <div className="px-5 py-3 border-b border-white/10 text-xs font-medium text-slate-300">
                    Reference Diagram
                  </div>
                  <TopicDiagram
                    type={topic.diagramType ?? 'orbit'}
                    coordinates={topic.coordinates}
                  />
                </div>
              </div>
            )}

            {/* Tab 3: Photo Plates */}
            {activeTab === 'gallery' && (
              <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6 sm:p-8">
                <div className="mb-5">
                  <h2 className="font-display text-xl font-semibold text-white">
                    Curated Photography
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Click any photo to inspect it in full resolution.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {enrichment.galleryImages.map((plate) => (
                    <button
                      key={plate.id}
                      type="button"
                      onClick={() =>
                        onInspectPlate({
                          id: plate.id,
                          title: plate.title,
                          subject: `${topic.categoryLabel} · ${topic.subTopicLabel}`,
                          instrument: enrichment.academicTrack,
                          wavelength: plate.tag,
                          coordinates: topic.coordinates,
                          dateCaptured: topic.date,
                          image: plate.image,
                          description: plate.caption,
                        })
                      }
                      className="group text-left rounded-lg overflow-hidden border border-white/10 hover:border-emerald-400/60 bg-[#070B14] transition-colors flex flex-col cursor-pointer"
                    >
                      <div className="relative h-28 w-full overflow-hidden bg-black">
                        <ResilientImage
                          src={plate.image}
                          alt={plate.title}
                          fallbackTitle={plate.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-3.5">
                        <h3 className="font-display text-sm font-semibold text-white group-hover:text-emerald-200 transition-colors leading-snug">
                          {plate.title}
                        </h3>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{plate.caption}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Clean Navigation Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-6">
              <h3 className="font-display text-base font-semibold text-white">
                More in {parentCategory.label}
              </h3>
              <ul className="mt-3 divide-y divide-white/10">
                {siblingTopics.map((sibling) => {
                  const isCurrent = sibling.id === topic.id;
                  return (
                    <li key={sibling.id}>
                      <a
                        href={ROUTES.topic(sibling.id)}
                        aria-current={isCurrent ? 'page' : undefined}
                        className={`w-full py-2.5 flex items-center justify-between gap-2 text-left text-xs transition-colors ${
                          isCurrent
                            ? 'text-emerald-400 font-semibold'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        <span>{sibling.subTopicLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#0B101D]/92 p-5 space-y-3">
              <a
                href={ROUTES.solarSystem3D}
                className="w-full inline-flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-white hover:text-emerald-300 border border-white/12 hover:border-emerald-400/50 bg-white/[0.03] rounded-lg transition-colors"
              >
                <span>Explore 3D Solar System</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={ROUTES.spaceClub}
                className="w-full inline-flex items-center justify-between px-3.5 py-2.5 text-xs font-medium text-amber-200 hover:text-amber-100 border border-amber-300/25 hover:border-amber-300/60 bg-amber-400/[0.06] rounded-lg transition-colors"
              >
                <span>Junior Space Club (Kids)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>
        </div>

        {/* Clean Related Articles Row */}
        {relatedTopics.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Continue Exploring
              </h2>
              <a
                href={ROUTES.category(topic.categoryId)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-emerald-300 transition-colors"
              >
                <span>All {topic.categoryLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTopics.map((rel) => (
                <a
                  key={rel.id}
                  href={ROUTES.topic(rel.id)}
                  className="group rounded-xl overflow-hidden border border-white/10 hover:border-emerald-400/50 bg-[#0B101D]/92 transition-colors flex flex-col justify-between"
                >
                  <div>
                    {rel.image && (
                      <div className="relative h-20 overflow-hidden border-b border-white/10 bg-black">
                        <ResilientImage
                          src={rel.image}
                          alt={rel.title}
                          fallbackTitle={rel.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="text-xs text-emerald-400 font-medium">
                        {rel.categoryLabel}
                      </div>
                      <h3 className="font-display text-base font-semibold text-white group-hover:text-emerald-200 transition-colors mt-1.5 leading-snug">
                        {rel.title}
                      </h3>
                    </div>
                  </div>
                  <div className="px-4 pb-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-slate-400">{rel.readTime}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-emerald-400">
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </section>
    </article>
  );
}
