import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Checks whether the user prefers reduced motion at the OS/browser level.
 */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  /** Delay in milliseconds before the fade/slide begins (great for staggered grids). */
  delayMs?: number;
  /** Vertical travel distance in pixels (default 18px). */
  distancePx?: number;
  /** Whether the element stays revealed after first entering the viewport (default true). */
  once?: boolean;
  /** Optional semantic wrapper tag. */
  as?: 'div' | 'section' | 'article' | 'header';
}

/**
 * Lightweight, zero-dependency IntersectionObserver reveal wrapper.
 * Uses GPU-composited opacity & translate3d classes from /src/index.css
 * and automatically respects `prefers-reduced-motion`.
 */
export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
  distancePx = 18,
  once = true,
  as = 'div',
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => prefersReducedMotion());

  useEffect(() => {
    if (isVisible && once) return;
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(node);
          } else if (!once) {
            setIsVisible(false);
          }
        }
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.04,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, isVisible]);

  const motionVars = {
    '--reveal-delay': `${delayMs}ms`,
    '--reveal-y': `${distancePx}px`,
  } as CSSProperties;

  const combinedClass = `reveal-base ${isVisible ? 'reveal-visible' : ''} ${className}`.trim();

  if (as === 'section') {
    return (
      <section
        ref={(el) => {
          ref.current = el;
        }}
        style={motionVars}
        className={combinedClass}
      >
        {children}
      </section>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={(el) => {
          ref.current = el;
        }}
        style={motionVars}
        className={combinedClass}
      >
        {children}
      </article>
    );
  }

  if (as === 'header') {
    return (
      <header
        ref={(el) => {
          ref.current = el;
        }}
        style={motionVars}
        className={combinedClass}
      >
        {children}
      </header>
    );
  }

  return (
    <div
      ref={(el) => {
        ref.current = el;
      }}
      style={motionVars}
      className={combinedClass}
    >
      {children}
    </div>
  );
}

export interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** Subtle parallax multiplier (-0.12 to 0.12 recommended). Positive drifts gently down on scroll. */
  speed?: number;
  /** Hard clamp in pixels so content never overlaps adjacent sections. */
  maxOffsetPx?: number;
}

/**
 * Smooth, GPU-composited scroll parallax container.
 * Uses passive scroll listeners + requestAnimationFrame, and automatically
 * pauses on narrow touch viewports (< 768px) or when `prefers-reduced-motion` is enabled.
 */
export function ParallaxLayer({
  children,
  className = '',
  speed = 0.05,
  maxOffsetPx = 22,
}: ParallaxLayerProps) {
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = layerRef.current;
    if (!node) return;
    if (prefersReducedMotion()) return;

    let rafId = 0;

    const updatePosition = () => {
      rafId = 0;
      if (window.innerWidth < 768) {
        node.style.transform = 'translate3d(0, 0, 0)';
        return;
      }

      const rect = node.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const deltaFromCenter = elementCenter - viewportCenter;
      const rawOffset = deltaFromCenter * speed;
      const clamped = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawOffset));
      node.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [speed, maxOffsetPx]);

  return (
    <div ref={layerRef} className={`will-change-transform ${className}`.trim()}>
      {children}
    </div>
  );
}

/**
 * Minimal 2px top reading progress bar driven via GPU scaleX transform.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 40 ? Math.min(1, Math.max(0, window.scrollY / scrollHeight)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      bar.style.opacity = progress > 0.008 ? '1' : '0';
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-emerald-400 via-sky-400 to-teal-300 opacity-0 transition-opacity duration-200"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
