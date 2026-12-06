import { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  GLOBAL_SEARCH_INDEX,
  SEARCH_GROUP_FILTERS,
  searchAllSiteObjects,
  type GlobalSearchItem,
  type SearchObjectGroup,
} from '../../lib/globalSearch';
import { ResilientImage } from '../ResilientImage';
import { ParallaxLayer } from '../MotionPrimitives';

const SAMPLE_SEARCH_TERMS = [
  'Saturn',
  'Betelgeuse',
  'Big Bounce',
  'Pulsars',
  'Europa',
  'Apollo',
  'Orion',
  'Eclipse',
] as const;

const ACCENT_TONE_CLASSES: Record<GlobalSearchItem['accentTone'], string> = {
  sky: 'text-sky-300',
  amber: 'text-amber-300',
  violet: 'text-violet-300',
  slate: 'text-slate-300',
  emerald: 'text-emerald-400',
};

interface ExploreGlobalSearchProps {
  onAction: (item: GlobalSearchItem) => void;
}

export function ExploreGlobalSearch({ onAction }: ExploreGlobalSearchProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchGroupFilter, setSearchGroupFilter] = useState<'all' | SearchObjectGroup>('all');
  const [showAllResults, setShowAllResults] = useState<boolean>(false);

  const searchResult = useMemo(
    () => searchAllSiteObjects(searchQuery, searchGroupFilter),
    [searchQuery, searchGroupFilter]
  );

  const visibleItems = showAllResults ? searchResult.items : searchResult.items.slice(0, 12);

  const clearSearch = () => {
    setSearchQuery('');
    setSearchGroupFilter('all');
    setShowAllResults(false);
  };

  return (
    <>
      <ParallaxLayer speed={-0.03} maxOffsetPx={12}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-xl">
            <h1
              id="explore-portals-heading"
              className="font-display font-semibold tracking-tight text-white leading-[1.12]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              Where would you like to explore?
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Pick a topic below, search all {GLOBAL_SEARCH_INDEX.length} objects across every
              page, or open an interactive tool.
            </p>
          </div>

          <div className="relative w-full md:w-96 shrink-0">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchGroupFilter('all');
                setShowAllResults(false);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') clearSearch();
              }}
              placeholder="Search planets, stars, missions, theories, photos..."
              aria-label="Search all objects across all pages"
              className="w-full pl-10 pr-9 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 bg-[#0D1322] border border-white/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </ParallaxLayer>

      {searchQuery.trim().length > 0 && (
        <div
          aria-live="polite"
          className="mb-8 rounded-xl border border-emerald-400/35 bg-[#0A101E]/96 p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5">
            <p className="text-xs font-medium text-emerald-300">
              {searchResult.totalMatches > 0
                ? `${searchResult.totalMatches} ${
                    searchResult.totalMatches === 1 ? 'object' : 'objects'
                  } found across all pages for “${searchQuery.trim()}”`
                : `No objects found across any page for “${searchQuery.trim()}”`}
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="text-xs text-slate-400 hover:text-white cursor-pointer"
            >
              Clear search
            </button>
          </div>

          {searchResult.totalMatches > 1 && (
            <div
              role="tablist"
              aria-label="Filter search results by section"
              className="flex flex-wrap items-center gap-1.5 mb-4 pb-3 border-b border-white/10"
            >
              {SEARCH_GROUP_FILTERS.map((filterTab) => {
                const count =
                  filterTab.id === 'all'
                    ? searchResult.totalMatches
                    : searchResult.countsByGroup[filterTab.id] ?? 0;
                if (filterTab.id !== 'all' && count === 0) return null;
                const active = searchGroupFilter === filterTab.id;
                return (
                  <button
                    key={filterTab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSearchGroupFilter(filterTab.id);
                      setShowAllResults(false);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                        : 'border-white/12 bg-white/[0.03] text-slate-300 hover:text-white hover:border-white/25'
                    }`}
                  >
                    {filterTab.label}{' '}
                    <span className={active ? 'text-slate-900/80' : 'text-slate-400'}>
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {visibleItems.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {visibleItems.map((item) => {
                  const accentClass = ACCENT_TONE_CLASSES[item.accentTone];
                  const cardInner = (
                    <>
                      {item.image && (
                        <div className="w-11 h-11 rounded-md overflow-hidden border border-white/10 bg-black shrink-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.title}
                            fallbackTitle={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className={`text-[11px] truncate ${accentClass}`}>
                          {item.pageLabel}
                          <span className="text-slate-500 mx-1">·</span>
                          <span className="text-slate-400">{item.kindLabel}</span>
                        </div>
                        <div className="text-sm font-medium text-white group-hover:text-emerald-200 truncate mt-0.5">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </>
                  );

                  const cardClasses =
                    'card-interactive group p-3 rounded-lg border border-white/10 hover:border-emerald-400/50 bg-white/[0.03] hover:bg-white/[0.06] flex items-center gap-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400';

                  if (item.action.type === 'navigate') {
                    return (
                      <a key={item.id} href={item.action.href} className={cardClasses}>
                        {cardInner}
                      </a>
                    );
                  }

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onAction(item)}
                      className={cardClasses}
                    >
                      {cardInner}
                    </button>
                  );
                })}
              </div>

              {searchResult.items.length > 12 && (
                <div className="mt-4 pt-3 border-t border-white/10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllResults((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-emerald-300 hover:text-white border border-emerald-400/30 hover:border-emerald-400/60 rounded-lg transition-colors cursor-pointer"
                  >
                    {showAllResults
                      ? 'Show top 12 results'
                      : `Show all ${searchResult.items.length} matching objects`}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Try searching:</span>
              {SAMPLE_SEARCH_TERMS.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => {
                    setSearchQuery(sample);
                    setSearchGroupFilter('all');
                  }}
                  className="px-2 py-0.5 rounded border border-white/12 bg-white/[0.04] text-slate-200 hover:border-emerald-400/50 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
