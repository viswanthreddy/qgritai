"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const STORAGE_KEY = "qgritai-analytics-consent";
type Choice = "granted" | "denied" | null;

function readChoice(): Choice {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/** Loads analytics and ad-measurement tags only after the visitor accepts. Renders nothing when no ids are configured. */
export function AnalyticsConsent({ gaId, linkedinPartnerId }: { gaId?: string; linkedinPartnerId?: string }) {
  const [choice, setChoice] = useState<Choice>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => { setChoice(readChoice()); setReady(true); }, []);

  if (!gaId && !linkedinPartnerId) return null;

  const decide = (value: Exclude<Choice, null>) => {
    try { window.localStorage.setItem(STORAGE_KEY, value); } catch { /* storage unavailable: keep the choice for this visit only */ }
    setChoice(value);
  };

  return <>
    {ready && choice === null && <div className="consent-banner" role="region" aria-label="Cookie choices">
      <p>We use analytics cookies to understand which pages help visitors and to measure our LinkedIn and Google outreach. Nothing loads unless you accept. See our <a href="/privacy">privacy notice</a>.</p>
      <div><button className="button button-small" onClick={() => decide("granted")}>Accept analytics</button><button className="button button-small button-secondary" onClick={() => decide("denied")}>Decline</button></div>
    </div>}
    {choice === "granted" && gaId && <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive"/>
      <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}</Script>
    </>}
    {choice === "granted" && linkedinPartnerId && <Script id="linkedin-insight" strategy="afterInteractive">{`window._linkedin_partner_id="${linkedinPartnerId}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s);})(window.lintrk);`}</Script>}
  </>;
}
