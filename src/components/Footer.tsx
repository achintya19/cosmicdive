import { NAV_CATEGORIES } from '../data/spaceData';
import { ROUTES } from '../lib/routes';

const FOOTER_PRIMARY_LINKS: { label: string; href: string; className?: string }[] = [
  { label: 'Explore', href: ROUTES.explore },
  { label: 'Missions', href: ROUTES.missions },
  { label: 'Sky Tonight', href: ROUTES.skyTonight, className: 'text-emerald-300 hover:text-emerald-200' },
  { label: 'Star Map', href: ROUTES.starMap, className: 'text-sky-300 hover:text-sky-200' },
  { label: 'ISS Live', href: ROUTES.issLive, className: 'text-teal-300 hover:text-teal-200' },
  { label: 'Moon Phase', href: ROUTES.moonPhase, className: 'text-amber-300 hover:text-amber-200' },
  { label: 'Origin of the Universe', href: ROUTES.universeOrigin },
  { label: 'Celestial Bodies', href: ROUTES.celestialBodies },
  { label: '3D Solar System', href: ROUTES.solarSystem3D },
  { label: 'Junior Space Club', href: ROUTES.spaceClub },
  { label: 'Timeline', href: ROUTES.timeline },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070E]/95 py-10 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <a
            href={ROUTES.home}
            className="font-display text-base font-semibold text-white hover:text-emerald-300 transition-colors"
          >
            CosmicDive
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300"
          >
            {FOOTER_PRIMARY_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${link.className ?? 'hover:text-white'} transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {NAV_CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={ROUTES.category(category.id)}
                className="text-slate-400 hover:text-emerald-300 transition-colors"
              >
                {category.label}
              </a>
            ))}
          </div>
          <p>Astronomy, planetary science &amp; spaceflight atlas.</p>
        </div>
      </div>
    </footer>
  );
}
