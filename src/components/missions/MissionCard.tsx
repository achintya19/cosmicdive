import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Compass,
  Globe,
  MapPin,
  Orbit,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { MissionDestination, SpaceMission } from '../../data/missionsData';
import { ROUTES } from '../../lib/routes';
import { RevealOnScroll } from '../MotionPrimitives';
import { ResilientImage } from '../ResilientImage';
import { getStatusBadgeStyle } from './missionHelpers';

function DestinationIcon({ destination }: { destination: MissionDestination }) {
  if (destination === 'Moon') return <Compass className="w-3.5 h-3.5 text-amber-300 shrink-0" />;
  if (destination === 'Mars') return <Orbit className="w-3.5 h-3.5 text-orange-300 shrink-0" />;
  if (destination === 'Earth Orbit') return <Globe className="w-3.5 h-3.5 text-sky-300 shrink-0" />;
  return <Sparkles className="w-3.5 h-3.5 text-emerald-300 shrink-0" />;
}

interface MissionCardProps {
  mission: SpaceMission;
  index: number;
  defaultExpanded?: boolean;
  isHighlighted?: boolean;
}

export function MissionCard({
  mission,
  index,
  defaultExpanded = false,
  isHighlighted = false,
}: MissionCardProps) {
  const [detailsOpen, setDetailsOpen] = useState<boolean>(defaultExpanded);
  const badge = getStatusBadgeStyle(mission.status);
  const isIndian = mission.program === 'Indian (ISRO)';

  useEffect(() => {
    if (defaultExpanded) {
      setDetailsOpen(true);
    }
  }, [defaultExpanded]);

  return (
    <RevealOnScroll delayMs={Math.min(index, 5) * 45} distancePx={16}>
      <article
        id={`mission-${mission.id}`}
        className={`card-interactive group h-full rounded-xl overflow-hidden border bg-[#0B101D]/96 flex flex-col justify-between scroll-mt-24 ${
          isHighlighted
            ? 'border-amber-400/75 ring-1 ring-amber-400/40'
            : isIndian
              ? 'border-white/14 hover:border-amber-400/55'
              : 'border-white/14 hover:border-emerald-400/55'
        }`}
      >
        <div>
          {/* High-Contrast Mission Media Strip */}
          <div className="relative h-32 w-full overflow-hidden border-b border-white/10 bg-black">
            <ResilientImage
              src={mission.image}
              alt={mission.name}
              fallbackTitle={mission.name}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B101D] via-[#0B101D]/35 to-black/30" />

            {/* Program Origin Indicator Top-Left */}
            <div className="absolute top-3 left-3">
              <span
                className={`inline-flex items-center px-2 py-1 rounded-md border text-[10px] font-semibold tracking-wide backdrop-blur-sm ${
                  isIndian
                    ? 'border-amber-400/45 bg-amber-500/18 text-amber-200'
                    : 'border-white/20 bg-slate-950/70 text-slate-200'
                }`}
              >
                {isIndian ? 'ISRO · India' : 'International'}
              </span>
            </div>

            {/* Explicit High-Contrast Status Badge Top-Right */}
            <div className="absolute top-3 right-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-semibold tracking-wide backdrop-blur-sm ${badge.classes}`}
              >
                <span aria-hidden="true" className="text-[9px] leading-none">
                  {badge.symbol}
                </span>
                <span>{mission.status}</span>
              </span>
            </div>

            {/* Destination Label Bottom-Left */}
            <div className="absolute bottom-2.5 left-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-100">
              <DestinationIcon destination={mission.destination} />
              <span>{mission.destination}</span>
            </div>
          </div>

          {/* Core High-Contrast Card Body */}
          <div className="p-5 space-y-3.5">
            <div>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white group-hover:text-emerald-200 transition-colors leading-snug">
                {mission.name}
              </h3>

              {/* Agency & Launch Date Metadata */}
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                <span className="font-medium text-slate-200">{mission.agency}</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums text-emerald-300">
                  <Calendar className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>{mission.launchDate}</span>
                </span>
              </div>
            </div>

            {/* Concise 2-Sentence Summary */}
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{mission.summary}</p>

            {/* Launch Vehicle & Launch Site Telemetry Strip */}
            <div className="rounded-lg border border-white/10 bg-[#070B14]/85 px-3 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11px]">
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 text-slate-400">
                  <Rocket className="w-3 h-3 text-emerald-400 shrink-0" />
                  <span>Launch Vehicle</span>
                </div>
                <div
                  className="mt-0.5 font-mono text-slate-100 leading-snug truncate"
                  title={mission.launchVehicle}
                >
                  {mission.launchVehicle}
                </div>
              </div>
              <div className="min-w-0">
                <div className="inline-flex items-center gap-1 text-slate-400">
                  <MapPin className="w-3 h-3 text-sky-400 shrink-0" />
                  <span>Launch Site</span>
                </div>
                <div
                  className="mt-0.5 text-slate-200 leading-snug truncate"
                  title={mission.launchSite}
                >
                  {mission.launchSite}
                </div>
              </div>
            </div>

            {/* Expandable Important Details & Technical Specs */}
            <div className="pt-0.5">
              <button
                type="button"
                aria-expanded={detailsOpen}
                onClick={() => setDetailsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/12 hover:border-white/25 bg-white/[0.025] hover:bg-white/[0.05] text-xs font-medium text-slate-200 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>
                  {detailsOpen ? 'Hide Key Details & Specs' : 'Key Details & Mission Specs'}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                    detailsOpen ? 'rotate-180 text-emerald-300' : ''
                  }`}
                />
              </button>

              {detailsOpen && (
                <div className="mt-2.5 space-y-2.5 rounded-lg border border-white/10 bg-[#070B14]/90 p-3">
                  <div
                    className={`pl-2.5 border-l-2 text-xs text-slate-200 leading-relaxed ${
                      isIndian ? 'border-amber-400/75' : 'border-emerald-400/75'
                    }`}
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-0.5">
                      Key Milestone / Objective
                    </span>
                    {mission.keyHighlight}
                  </div>

                  <dl className="divide-y divide-white/8 text-xs">
                    {mission.keySpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-1.5 first:pt-1 last:pb-0 flex items-baseline justify-between gap-3"
                      >
                        <dt className="text-slate-400 shrink-0">{spec.label}</dt>
                        <dd className="text-slate-100 font-mono text-[11px] text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Clean Hairline Footer */}
        <div className="px-5 py-3.5 border-t border-white/10 bg-[#070B14]/75 flex items-center justify-between gap-3 text-xs">
          <span
            className="text-slate-400 font-mono text-[11px] truncate"
            title={mission.orbitOrVehicle}
          >
            {mission.orbitOrVehicle}
          </span>
          {mission.relatedTopicId ? (
            <a
              href={ROUTES.topic(mission.relatedTopicId)}
              className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:text-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-sm"
            >
              <span>Mission Dossier</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          ) : (
            <span className="text-slate-500 whitespace-nowrap shrink-0">Flight Manifest</span>
          )}
        </div>
      </article>
    </RevealOnScroll>
  );
}
