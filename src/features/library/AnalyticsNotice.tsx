import { useState } from "react";
import { analyticsConsent, setAnalyticsConsent, trackPageView } from "../../lib/analytics";

export function AnalyticsNotice() {
  const configured = /^G-[A-Z0-9]+$/.test(import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() ?? "");
  const [visible, setVisible] = useState(() => analyticsConsent() === null);
  if (!configured || !visible) return null;
  const save = (choice: "accepted" | "rejected") => { setAnalyticsConsent(choice); setVisible(false); if (choice === "accepted") trackPageView(location.hash.slice(2) || "entrance"); };
  return <aside className="htp-analytics-notice" aria-label="Analytics preference">
    <div><strong>Help improve the library?</strong><p>Optional Google Analytics helps us understand visits and popular pages. It stays off unless you accept. <a href={`${import.meta.env.BASE_URL}privacy.html`}>Privacy policy</a></p></div>
    <div className="htp-analytics-notice__actions"><button type="button" onClick={() => save("rejected")}>No thanks</button><button type="button" onClick={() => save("accepted")}>Allow analytics</button></div>
  </aside>;
}
