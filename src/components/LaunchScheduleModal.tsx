import { useState } from 'react';
import { X } from 'lucide-react';
import { UPCOMING_EVENTS, type SpaceEvent } from '../data/spaceData';
import { useDismissibleLayer } from '../hooks/useDismissibleLayer';

interface LaunchScheduleModalProps {
  open: boolean;
  onClose: () => void;
}

type FilterCategory = 'All' | SpaceEvent['category'];

export function LaunchScheduleModal({ open, onClose }: LaunchScheduleModalProps) {
  const [filter, setFilter] = useState<FilterCategory>('All');

  useDismissibleLayer({ enabled: open, onDismiss: onClose });

  if (!open) return null;

  const filteredEvents =
    filter === 'All'
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((event) => event.category === filter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="schedule-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-xl border border-white/15 bg-[#090D18] text-slate-100 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10 bg-[#090D18]/95 backdrop-blur-md">
          <div>
            <h2 id="schedule-modal-title" className="font-display text-xl font-semibold text-white">
              Launch &amp; Celestial Schedule
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Orbital launch windows, deep-space milestones, and global night-sky events
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close launch schedule"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-1.5 mb-6 overflow-x-auto pb-1">
            {(['All', 'Launch', 'Celestial', 'Milestone'] as FilterCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/[0.04] text-slate-300 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {cat === 'All' ? 'All Events' : `${cat}s`}
              </button>
            ))}
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
              >
                <div className="md:col-span-3 font-mono tabular-nums">
                  <div className="text-sm font-medium text-white">{evt.date}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{evt.windowUtc}</div>
                </div>
                <div className="md:col-span-6">
                  <div className="text-xs text-blue-400 font-medium">
                    {evt.category} · {evt.agency}
                  </div>
                  <div className="font-display text-base font-medium text-white mt-0.5">
                    {evt.title}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{evt.summary}</p>
                </div>
                <div className="md:col-span-3 md:text-right text-xs text-slate-400">
                  {evt.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
