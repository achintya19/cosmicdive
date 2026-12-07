/**
 * Google Analytics 4 (gtag.js) integration for all CosmicDive MPA pages.
 * Configure VITE_GA_MEASUREMENT_ID (e.g., G-ABC123DEF4) in your environment
 * (Cloudflare Pages Environment Variables or local .env).
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const DEFAULT_GA_MEASUREMENT_ID = 'G-PDGCYSLZ31';
const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;
const PLACEHOLDER_IDS = new Set(['G-XXXXXXXXXX', 'G-YOUR_ID_HERE']);

let initializedMeasurementId: string | null = null;
let staticTagDetected = false;

function resolveMeasurementId(): string {
  const raw = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (typeof raw === 'string') {
    const trimmed = raw.trim().toUpperCase();
    if (GA_MEASUREMENT_ID_PATTERN.test(trimmed) && !PLACEHOLDER_IDS.has(trimmed)) {
      return trimmed;
    }
  }
  return DEFAULT_GA_MEASUREMENT_ID;
}

/**
 * Ensures Google Tag (gtag.js) is active when a valid GA4 Measurement ID is configured.
 * If the static <head> tag was already injected at build time, reuses it without duplicating.
 */
export function initGoogleAnalytics(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  if (initializedMeasurementId) return true;

  const measurementId = resolveMeasurementId();

  // Reuse static <head> Google tag injected by Vite during build/dev
  const existingTag = document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
  if (existingTag && typeof window.gtag === 'function') {
    staticTagDetected = true;
    initializedMeasurementId = measurementId ?? 'static';
    return true;
  }

  if (!measurementId) return false;

  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function gtag() {
    // gtag.js requires pushing the native Arguments object onto dataLayer.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });

  const scriptId = 'ga4-gtag-script';
  if (!document.getElementById(scriptId)) {
    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  initializedMeasurementId = measurementId;
  return true;
}

/**
 * Records a GA4 page_view event when running without the static <head> tag.
 * Skips when the static <head> gtag('config') snippet already recorded the initial page view.
 */
export function trackPageView(pagePath: string, pageTitle: string): void {
  if (staticTagDetected) return;
  if (!initializedMeasurementId || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', 'page_view', {
    page_title: pageTitle,
    page_path: pagePath,
    page_location: window.location.href,
  });
}

/**
 * Records a custom GA4 event when analytics is active.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!initializedMeasurementId || typeof window === 'undefined' || !window.gtag) return;
  window.gtag('event', eventName, params);
}
