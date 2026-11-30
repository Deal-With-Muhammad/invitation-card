// Cookie-free visitor analytics, shared with the owner's other sites: the script
// (dwm.js) and the numbers (/api/views, /stats/<id>) are served from this origin.

export const DWM_ORIGIN = process.env.NEXT_PUBLIC_DWM_ORIGIN || "https://www.dealwithmuhammad.com";

/** Sends a named event to the analytics script. Never throws. */
export function trackEvent(name: string) {
  try {
    if (typeof window === "undefined" || !name) return;
    (window as unknown as { dwm?: (n: string) => void }).dwm?.(name);
  } catch {
    /* analytics must never break the page */
  }
}
