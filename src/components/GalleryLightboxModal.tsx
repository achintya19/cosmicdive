import { X } from 'lucide-react';
import type { GalleryPlate } from '../data/spaceData';
import { useDismissibleLayer } from '../hooks/useDismissibleLayer';
import { ResilientImage } from './ResilientImage';

interface GalleryLightboxModalProps {
  plate: GalleryPlate | null;
  onClose: () => void;
}

export function GalleryLightboxModal({ plate, onClose }: GalleryLightboxModalProps) {
  useDismissibleLayer({ enabled: Boolean(plate), onDismiss: onClose });

  if (!plate) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-plate-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/88 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#080C16] overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div className="text-xs font-mono text-slate-400 truncate">
            {plate.instrument} · {plate.wavelength} · {plate.coordinates}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close observation plate"
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-black max-h-[36vh] overflow-hidden flex items-center justify-center">
          <ResilientImage
            src={plate.image}
            alt={plate.title}
            fallbackTitle={plate.title}
            className="w-full max-h-[36vh] object-contain"
          />
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10">
          <div className="max-w-2xl">
            <p className="text-xs text-blue-400">
              {plate.subject} · Captured {plate.dateCaptured}
            </p>
            <h3 id="lightbox-plate-title" className="font-display text-xl font-semibold text-white mt-1">
              {plate.title}
            </h3>
            <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{plate.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
