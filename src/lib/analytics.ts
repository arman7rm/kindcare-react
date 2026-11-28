import { GOOGLE_ADS } from "../content/site";
import type { FormType } from "./submitForm";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Loads the Google tag for Google Ads conversion tracking.
 * Does nothing until GOOGLE_ADS.id is set in src/content/site.ts.
 * Only conversions are measured: no remarketing audiences, and form
 * contents are never sent to Google.
 */
export function initAnalytics() {
  if (!GOOGLE_ADS.id || window.gtag) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // The Google tag expects the arguments object itself, not an array.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GOOGLE_ADS.id, { allow_ad_personalization_signals: false });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_ADS.id)}`;
  document.head.appendChild(script);
}

/** Records a Google Ads conversion for a form that was submitted successfully. */
export function trackConversion(formType: FormType) {
  const label = GOOGLE_ADS.labels[formType];
  if (!GOOGLE_ADS.id || !label || !window.gtag) return;
  window.gtag("event", "conversion", { send_to: `${GOOGLE_ADS.id}/${label}` });
}
