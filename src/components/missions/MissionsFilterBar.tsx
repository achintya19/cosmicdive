import { Filter, Rocket, RotateCcw, Search, X } from 'lucide-react';
import {
  MISSION_DESTINATION_OPTIONS,
  MISSION_PROGRAM_OPTIONS,
  MISSION_STATUS_OPTIONS,
  type MissionDestination,
  type MissionProgram,
  type MissionStatus,
} from '../../data/missionsData';
import type {
  DestinationFilter,
  MissionSort,
  ProgramFilter,
  StatusFilter,
} from './missionHelpers';

interface MissionsFilterBarProps {
  variant: 'page' | 'section';
  programFilter: ProgramFilter;
  statusFilter: StatusFilter;
  destinationFilter: DestinationFilter;
  searchQuery: string;
  sortOrder: MissionSort;
  isFiltered: boolean;
  displayedCount: number;
  matchingCount: number;
  countsByProgram: Record<MissionProgram, number>;
  countsByStatus: Record<MissionStatus, number>;
  countsByDestination: Record<MissionDestination, number>;
  onProgramChange: (program: ProgramFilter) => void;
  onStatusChange: (status: StatusFilter) => void;
  onDestinationChange: (destination: DestinationFilter) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: MissionSort) => void;
  onReset: () => void;
}

export function MissionsFilterBar({
  variant,
  programFilter,
  statusFilter,
  destinationFilter,
  searchQuery,
  sortOrder,
  isFiltered,
  displayedCount,
  matchingCount,
  countsByProgram,
  countsByStatus,
  countsByDestination,
  onProgramChange,
  onStatusChange,
  onDestinationChange,
  onSearchChange,
  onSortChange,
  onReset,
}: MissionsFilterBarProps) {
  return (
    <div className="rounded-xl border border-white/14 bg-[#080D1A]/94 p-4 sm:p-5 space-y-4">
      {/* Top Row: Indian (ISRO) vs International Tabs + Mission Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-white/10">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <Rocket className="w-3 h-3 text-amber-400" />
            <span>Space Program</span>
          </div>
          <div
            role="group"
            aria-label="Filter missions by space program"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(['All', ...MISSION_PROGRAM_OPTIONS] as ProgramFilter[]).map((program) => {
              const active = programFilter === program;
              const count =
                program === 'All'
                  ? countsByProgram['Indian (ISRO)'] + countsByProgram.International
                  : countsByProgram[program];
              const isIndianTab = program === 'Indian (ISRO)';
              return (
                <button
                  key={program}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onProgramChange(program)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    active
                      ? isIndianTab
                        ? 'bg-amber-400 text-slate-950 border-amber-400 font-semibold'
                        : 'bg-white text-slate-950 border-white font-semibold'
                      : 'border-white/12 bg-white/[0.03] text-slate-200 hover:text-white hover:border-white/30'
                  }`}
                >
                  <span>{program === 'All' ? 'All Programs' : program}</span>
                  <span
                    className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                      active ? 'text-slate-900/75' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Mission / Vehicle / Agency Search */}
        <div className="w-full lg:w-80">
          <label htmlFor={`missions-search-${variant}`} className="sr-only">
            Search Indian and international missions
          </label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id={`missions-search-${variant}`}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Chandrayaan, Gaganyaan, LVM3, Artemis…"
              className="w-full pl-9 pr-8 py-2 text-xs text-white placeholder:text-slate-500 bg-[#0B1222] border border-white/15 rounded-lg focus:outline-none focus:border-emerald-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear mission search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Middle Row: Status & Destination Filter Groups */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <Filter className="w-3 h-3 text-emerald-400" />
            <span>Mission Status</span>
          </div>
          <div
            role="group"
            aria-label="Filter missions by status"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(['All', ...MISSION_STATUS_OPTIONS] as StatusFilter[]).map((status) => {
              const active = statusFilter === status;
              const count =
                status === 'All'
                  ? countsByStatus.Active + countsByStatus.Upcoming + countsByStatus.Completed
                  : countsByStatus[status];
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onStatusChange(status)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    active
                      ? 'bg-emerald-400 text-slate-950 border-emerald-400 font-semibold'
                      : 'border-white/12 bg-white/[0.03] text-slate-200 hover:text-white hover:border-white/30'
                  }`}
                >
                  <span>{status}</span>
                  <span
                    className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                      active ? 'text-slate-900/75' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="text-[11px] font-medium text-slate-400">Destination</div>
          <div
            role="group"
            aria-label="Filter missions by destination"
            className="flex flex-wrap items-center gap-1.5"
          >
            {(['All', ...MISSION_DESTINATION_OPTIONS] as DestinationFilter[]).map((dest) => {
              const active = destinationFilter === dest;
              const count =
                dest === 'All'
                  ? countsByDestination.Moon +
                    countsByDestination.Mars +
                    countsByDestination['Deep Space'] +
                    countsByDestination['Earth Orbit']
                  : countsByDestination[dest];
              return (
                <button
                  key={dest}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onDestinationChange(dest)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    active
                      ? 'bg-white text-slate-950 border-white font-semibold'
                      : 'border-white/12 bg-white/[0.03] text-slate-200 hover:text-white hover:border-white/30'
                  }`}
                >
                  <span>{dest}</span>
                  <span
                    className={`ml-1.5 font-mono tabular-nums text-[11px] ${
                      active ? 'text-slate-700' : 'text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Utility Strip: Result Count, Sort & Reset */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="text-slate-300 font-mono tabular-nums">
          Showing <span className="text-white font-semibold">{displayedCount}</span> of{' '}
          <span className="text-white font-semibold">{matchingCount}</span> matching{' '}
          {matchingCount === 1 ? 'mission' : 'missions'}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <label className="inline-flex items-center gap-2 text-slate-400">
            <span>Sort:</span>
            <select
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value as MissionSort)}
              aria-label="Sort missions"
              className="px-2.5 py-1.5 text-xs font-medium text-white bg-[#0B1222] border border-white/15 rounded-lg focus:outline-none focus:border-emerald-400 cursor-pointer"
            >
              <option value="newest">Newest Launch First</option>
              <option value="oldest">Oldest Launch First</option>
              <option value="alpha">Mission Name (A–Z)</option>
            </select>
          </label>

          {isFiltered && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-emerald-300 hover:text-white border border-emerald-400/35 hover:border-emerald-400/70 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
