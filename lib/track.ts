/**
 * Provider-agnostic analytics event — replaces @vercel/analytics, which
 * only works when hosted on Vercel (its script 404s elsewhere).
 *
 * Forwards to whichever analytics script is present on the page, in order
 * of preference: Plausible → gtag (GA4) → GTM dataLayer. With none
 * installed it is a silent no-op, so call sites never need guarding.
 * To start collecting events on Hostinger, drop one of those script tags
 * into app/layout.tsx.
 */

type EventProps = Record<string, string | number | boolean | null>;

type AnalyticsWindow = Window & {
  plausible?: (event: string, options?: { props: EventProps }) => void;
  gtag?: (command: "event", event: string, props?: EventProps) => void;
  dataLayer?: Record<string, unknown>[];
};

export function track(event: string, props?: EventProps): void {
  if (typeof window === "undefined") return;
  const w = window as AnalyticsWindow;
  if (typeof w.plausible === "function") {
    w.plausible(event, props ? { props } : undefined);
  } else if (typeof w.gtag === "function") {
    w.gtag("event", event, props);
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...props });
  }
}
