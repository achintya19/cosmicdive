import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  CHRONICLE_ERAS,
  HUMAN_SPACE_MILESTONES,
  type ChronicleEraId,
} from '../data/humanChronicleData';
import { ResilientImage } from './ResilientImage';
import { ROUTES } from '../lib/routes';

interface HumanSpaceChroniclePageProps {
  onOpenSchedule: () => void;
}

export function HumanSpaceChroniclePage({
  onOpenSchedule,
}: HumanSpaceChroniclePageProps) {
  const [activeEra, setActiveEra] = useState<ChronicleEraId>(() => {
    if (typeof window === 'undefined') return 'all';
    const eraParam = new URLSearchParams(window.location.search).get('era');
    if (eraParam === 'dawn' || eraParam === 'lunar' || eraParam === 'orbital' || eraParam === 'modern') {
      return eraParam;
    }
    return 'all';
  });

  const visibleMilestones = useMemo(() => {
    if (activeEra === 'all') return HUMAN_SPACE_MILESTONES;
    return HUMAN_SPACE_MILESTONES.filter((m) => m.eraId === activeEra);
  }, [activeEra]);

  const activeEraMeta = useMemo(
    () => CHRONICLE_ERAS.find((e) => e.id === activeEra) ?? null,
    [activeEra]
  );

  const jumpToMilestone = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="pb-20">
      {/* Premium Museum-Editorial Hero Banner */}
      <section className="pt-8 sm:pt-12 pb-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <a
              href={ROUTES.explore}
              className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-emerald-300 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Explore Atlas</span>
            </a>
            <div className="text-xs font-mono text-emerald-400/90">
              Chronological Exhibition · 1957 – 2030s · {HUMAN_SPACE_MILESTONES.length} Chapters
            </div>
          </div>

          <div className="max-w-3xl">
            <h1
              className="font-display font-semibold tracking-tight text-white leading-[1.06]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.6rem)' }}
            >
              Human Advancements in Space
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed max-w-2xl">
              A sequential chronicle of humanity’s ascent beyond Earth—tracing every pivotal leap
              from the first orbital radio beacon in 1957 and Apollo’s lunar landings to deep-space
              probes, permanent orbital laboratories, and the Artemis return to the Moon.
            </p>
          </div>
        </div>
      </section>

      {/* Premium ViewSpace-Style 4-Card Dark Era Showcase + Wide-Tracked Emerald Underline Tabs */}
      <section className="py-12 sm:py-14 bg-[#070A12]/76 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 4-Card Dark Era Visual Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {CHRONICLE_ERAS.map((era, idx) => {
              const isSelected = activeEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setActiveEra(era.id)}
                  className={`group text-center overflow-hidden rounded-sm border transition-all duration-200 bg-[#12151E]/95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isSelected
                      ? 'border-emerald-400/75'
                      : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="relative h-24 w-full overflow-hidden bg-black">
                    <ResilientImage
                      src={era.image}
                      alt={era.label}
                      fallbackTitle={era.label}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-200">
                      <span>Era 0{idx + 1}</span>
                      <span>{era.span}</span>
                    </div>
                  </div>
                  <div className="py-4 px-3 bg-[#141720]">
                    <span
                      className={`font-sans text-sm font-semibold tracking-wide transition-colors ${
                        isSelected
                          ? 'text-emerald-400'
                          : 'text-white group-hover:text-emerald-300'
                      }`}
                    >
                      {era.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Wide-Tracked Emerald-Teal Underline Era Tabs */}
          <div className="max-w-5xl mx-auto mb-10">
            <div
              role="tablist"
              aria-label="Filter space chronicle by historical era"
              className="flex items-center justify-between gap-6 sm:gap-8 overflow-x-auto border-b border-white/15"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeEra === 'all'}
                onClick={() => setActiveEra('all')}
                className={`relative pb-4 pt-1 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeEra === 'all'
                    ? 'text-emerald-400'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                <span>All Eras (1957–2030s)</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[3px] transition-opacity duration-200 ${
                    activeEra === 'all' ? 'bg-emerald-400 opacity-100' : 'opacity-0'
                  }`}
                />
              </button>

              {CHRONICLE_ERAS.map((era) => {
                const isSelected = activeEra === era.id;
                return (
                  <button
                    key={era.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveEra(era.id)}
                    className={`relative pb-4 pt-1 text-xs sm:text-[13px] font-medium tracking-[0.2em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'text-emerald-400'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <span>{era.shortLabel}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 bottom-0 h-[3px] transition-opacity duration-200 ${
                        isSelected ? 'bg-emerald-400 opacity-100' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="text-center mt-8">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {activeEraMeta
                  ? `${activeEraMeta.label} (${activeEraMeta.span})`
                  : 'Complete Sequential Timeline'}
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl mx-auto mt-2.5 leading-relaxed">
                {activeEraMeta
                  ? activeEraMeta.summary
                  : 'Follow all fourteen chapters in strict chronological order, from the first orbital launch in 1957 to modern deep-space exploration.'}
              </p>
            </div>
          </div>

          {/* Compact Sequential Chapter Jump Rail */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
            {visibleMilestones.map((ms) => (
              <button
                key={`jump-${ms.id}`}
                type="button"
                onClick={() => jumpToMilestone(ms.id)}
                className="px-2.5 py-1.5 rounded border border-white/10 bg-[#0A0F1D]/90 hover:border-emerald-400/50 hover:text-emerald-300 text-[11px] font-mono tabular-nums text-slate-300 transition-colors cursor-pointer"
              >
                {ms.chapter} · {ms.year}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Sequential Editorial Chapters */}
      <section aria-label="Sequential human spaceflight milestones" className="pt-12 sm:pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {visibleMilestones.map((ms) => (
            <article
              key={ms.id}
              id={ms.id}
              className="scroll-mt-24 rounded-xl border border-white/15 bg-[#090D18]/92 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Margin Chronology Column (3 columns) */}
                <div className="lg:col-span-3 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/10 bg-[#070B14] flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-mono text-emerald-400">
                      Chapter {ms.chapter} / {String(HUMAN_SPACE_MILESTONES.length).padStart(2, '0')}
                    </div>
                    <div className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-white mt-2 tracking-tight">
                      {ms.year}
                    </div>
                    <div className="text-xs text-slate-400 mt-1.5">{ms.eraLabel}</div>
                  </div>

                  {/* Key Technical Specs */}
                  <div className="mt-6 pt-5 border-t border-white/10 space-y-3">
                    {ms.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="text-[11px] text-slate-400">{metric.label}</div>
                        <div className="font-mono tabular-nums text-sm font-semibold text-white mt-0.5">
                          {metric.value}
                          {metric.unit && (
                            <span className="text-[11px] font-normal text-slate-400 ml-1.5">
                              {metric.unit}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Center Editorial Narrative Column (6 columns) */}
                <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                      {ms.title}
                    </h3>
                    <p className="text-sm text-emerald-300/90 mt-1.5 leading-snug">
                      {ms.subtitle}
                    </p>
                    <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                      {ms.narrative}
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Engineering Breakthrough
                        </div>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {ms.breakthrough}
                        </p>
                      </div>
                      <div>
                        <div className="text-[11px] font-mono text-slate-400">
                          Lasting Legacy
                        </div>
                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {ms.legacy}
                        </p>
                      </div>
                    </div>
                  </div>

                  {ms.relatedTopicId && (
                    <div className="mt-6 pt-4 border-t border-white/10">
                      <a
                        href={ROUTES.topic(ms.relatedTopicId)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <span>Open Related Mission Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Right Compact Archival Plate Column (3 columns) */}
                <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/10 bg-[#070B14] p-4 flex flex-col justify-center gap-3">
                  <div className="relative h-[125px] rounded-md overflow-hidden border border-white/10 bg-black">
                    <ResilientImage
                      src={ms.image}
                      alt={ms.title}
                      fallbackTitle={ms.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-[11px] font-display italic text-slate-400 leading-snug">
                    {ms.imageCaption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing Action Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="rounded-xl border border-white/15 bg-[#090D18]/92 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-mono text-emerald-400">Continue Exploring</div>
              <h3 className="font-display text-xl font-semibold text-white mt-1">
                Return to the Live Cosmic Atlas or Inspect Upcoming Missions
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={ROUTES.home}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/35 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Space Atlas</span>
              </a>
              <button
                type="button"
                onClick={onOpenSchedule}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Launch Schedule</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
