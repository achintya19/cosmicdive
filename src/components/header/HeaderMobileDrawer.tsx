import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { NAV_CATEGORIES, type CategoryId } from '../../data/spaceData';
import { ROUTES } from '../../lib/routes';
import { UniverseOriginIcon } from '../UniverseOriginIcon';
import type { ActivePage } from '../Header';
import {
  MOBILE_GLOBAL_MISSION_LINKS,
  MOBILE_ISRO_LINKS,
} from './missionDropdownData';

interface HeaderMobileDrawerProps {
  activePage: ActivePage;
}

const MOBILE_OBSERVATORY_LINKS: {
  page: ActivePage;
  href: string;
  label: string;
  activeClass: string;
  idleClass: string;
}[] = [
  {
    page: 'sky-tonight',
    href: ROUTES.skyTonight,
    label: 'Sky Tonight',
    activeClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200',
    idleClass: 'border-emerald-400/25 bg-emerald-500/[0.06] text-emerald-100',
  },
  {
    page: 'star-map',
    href: ROUTES.starMap,
    label: 'Star Map',
    activeClass: 'border-sky-400/70 bg-sky-500/15 text-sky-200',
    idleClass: 'border-white/10 bg-white/[0.03] text-slate-200',
  },
  {
    page: 'iss-live',
    href: ROUTES.issLive,
    label: 'ISS Live',
    activeClass: 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200',
    idleClass: 'border-white/10 bg-white/[0.03] text-slate-200',
  },
  {
    page: 'moon-phase',
    href: ROUTES.moonPhase,
    label: 'Moon Live',
    activeClass: 'border-amber-300/70 bg-amber-400/15 text-amber-200',
    idleClass: 'border-white/10 bg-white/[0.03] text-slate-200',
  },
];

export function HeaderMobileDrawer({ activePage }: HeaderMobileDrawerProps) {
  const [missionsExpanded, setMissionsExpanded] = useState(false);
  const [expandedCat, setExpandedCat] = useState<CategoryId | null>(null);

  return (
    <div className="md:hidden border-t border-white/10 bg-[#080C16]/98 max-h-[80vh] overflow-y-auto">
      <div className="px-4 py-4 space-y-2">
        <a
          href={ROUTES.explore}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'explore'
              ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-300'
              : 'border-white/10 bg-white/[0.03] text-white'
          }`}
        >
          <span>Explore Hub</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <div
          className={`rounded-lg border transition-colors ${
            activePage === 'missions'
              ? 'border-emerald-400/60 bg-emerald-500/10'
              : 'border-white/10 bg-white/[0.03]'
          }`}
        >
          <button
            type="button"
            aria-expanded={missionsExpanded}
            onClick={() => setMissionsExpanded((prev) => !prev)}
            className={`w-full flex items-center justify-between py-2.5 px-3 text-sm font-medium cursor-pointer ${
              activePage === 'missions' ? 'text-emerald-300' : 'text-white'
            }`}
          >
            <span>Space Missions</span>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 transition-transform ${
                missionsExpanded ? 'rotate-180 text-emerald-400' : ''
              }`}
            />
          </button>

          {missionsExpanded && (
            <div className="px-2.5 pb-3 pt-1 border-t border-white/10 space-y-2.5">
              <a
                href={ROUTES.missions}
                className="flex items-center justify-between py-1.5 px-2.5 rounded-md text-xs font-semibold text-emerald-300 bg-emerald-500/10"
              >
                <span>All Space Missions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <div className="space-y-1">
                <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300/90">
                  Indian Missions (ISRO)
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {MOBILE_ISRO_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`py-1.5 px-2.5 text-xs rounded-md ${
                        link.highlighted
                          ? 'text-amber-200 hover:text-white bg-amber-500/[0.08]'
                          : 'text-slate-200 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <p className="px-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  International &amp; Destinations
                </p>
                <div className="grid grid-cols-2 gap-1">
                  {MOBILE_GLOBAL_MISSION_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={`py-1.5 px-2.5 text-xs hover:text-white rounded-md hover:bg-white/5 ${
                        link.accent ?? 'text-slate-200'
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          {MOBILE_OBSERVATORY_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`py-2 px-2 rounded-lg text-xs font-medium border text-center transition-colors ${
                activePage === link.page ? link.activeClass : link.idleClass
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href={ROUTES.solarSystem3D}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'solar-system-3d'
              ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-300'
              : 'border-white/10 bg-white/[0.03] text-white'
          }`}
        >
          <span>3D Solar System</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <a
          href={ROUTES.universeOrigin}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'universe-origin'
              ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-300'
              : 'border-white/10 bg-white/[0.03] text-white'
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <UniverseOriginIcon className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>Origin of the Universe &amp; Theories</span>
          </span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <a
          href={ROUTES.celestialBodies}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'celestial-bodies'
              ? 'border-sky-300/60 bg-sky-500/10 text-sky-300'
              : 'border-sky-300/20 bg-sky-500/[0.05] text-sky-100'
          }`}
        >
          <span>Celestial Bodies Field Guide</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <a
          href={ROUTES.spaceClub}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'space-club'
              ? 'border-amber-300/70 bg-amber-400/15 text-amber-200'
              : 'border-amber-300/25 bg-amber-400/[0.06] text-amber-100'
          }`}
        >
          <span>Junior Space Club (Kids &amp; School)</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <a
          href={ROUTES.timeline}
          className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-sm font-medium border transition-colors ${
            activePage === 'chronicle'
              ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-300'
              : 'border-white/10 bg-white/[0.03] text-white'
          }`}
        >
          <span>Space Timeline</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        <div className="pt-3 border-t border-white/10">
          <p className="text-xs font-medium text-slate-400 px-1 pb-2">Browse Topics</p>
          {NAV_CATEGORIES.map((category) => {
            const expanded = expandedCat === category.id;
            return (
              <div key={category.id} className="border-b border-white/10 last:border-b-0">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpandedCat(expanded ? null : category.id)}
                  className="w-full flex items-center justify-between py-2.5 px-1 text-left text-sm font-medium text-white cursor-pointer"
                >
                  <span>{category.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      expanded ? 'rotate-180 text-emerald-400' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="pl-2 pb-2.5 space-y-1">
                    {category.subTopics.map((sub) => (
                      <a
                        key={sub.id}
                        href={ROUTES.topic(sub.id)}
                        className="block py-1.5 px-3 text-xs text-slate-300 hover:text-white rounded-md hover:bg-white/5"
                      >
                        {sub.label}
                      </a>
                    ))}
                    <a
                      href={ROUTES.category(category.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-emerald-400"
                    >
                      <span>All {category.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
