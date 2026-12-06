import { useEffect, type RefObject } from 'react';

interface DismissibleLayerOptions {
  /** Whether the layer is currently open and listening for dismissal gestures. */
  enabled: boolean;
  /** Callback invoked when Escape is pressed or a pointer press occurs outside containerRef. */
  onDismiss: () => void;
  /** Optional container ref; when provided, pointer presses outside this element dismiss the layer. */
  containerRef?: RefObject<HTMLElement | null>;
  /** Optional guard returning true to temporarily suppress dismissal (e.g. while fullscreen). */
  ignoreWhen?: () => boolean;
}

/**
 * Shared accessibility hook for modals, popovers, and dropdown menus:
 * handles Escape key dismissal and optional click-outside detection with automatic cleanup.
 */
export function useDismissibleLayer({
  enabled,
  onDismiss,
  containerRef,
  ignoreWhen,
}: DismissibleLayerOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (ignoreWhen?.()) return;
      onDismiss();
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef?.current) return;
      if (ignoreWhen?.()) return;
      if (!containerRef.current.contains(event.target as Node)) {
        onDismiss();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    if (containerRef) {
      document.addEventListener('pointerdown', handlePointerDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (containerRef) {
        document.removeEventListener('pointerdown', handlePointerDown);
      }
    };
  }, [enabled, onDismiss, containerRef, ignoreWhen]);
}
