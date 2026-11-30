const consentKey = "htp-analytics-consent-v1";
type Gtag = (...args: unknown[]) => void;
declare global { interface Window { dataLayer?: unknown[]; gtag?: Gtag } }

export function analyticsConsent() {
  try { return localStorage.getItem(consentKey); } catch { return null; }
}

export function setAnalyticsConsent(consent: "accepted" | "rejected") {
  try { localStorage.setItem(consentKey, consent); } catch { /* Analytics stays off when storage is unavailable. */ }
  if (consent === "accepted") initializeAnalytics();
}

function initializeAnalytics() {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!id || !/^G-[A-Z0-9]+$/.test(id)) return;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag = (...args: unknown[]) => { window.dataLayer?.push(args); };
    window.gtag("js", new Date());
    window.gtag("config", id, { send_page_view: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.append(script);
  }
}

export function trackPageView(route: string) {
  if (analyticsConsent() !== "accepted") return;
  initializeAnalytics();
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();
  if (!id || !window.gtag) return;
  window.gtag("event", "page_view", { page_title: document.title, page_path: `/#/${route}`, page_location: `${location.origin}/#/${route}` });
}
