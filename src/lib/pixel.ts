/**
 * Meta Pixel integration (single, centralised loader).
 *
 * - The Pixel ID comes from the VITE_PIXEL_ID environment variable (.env at the
 *   project root). The literal below is only the fallback used when the variable
 *   is not set, so the page keeps working in preview and after publish.
 * - initMetaPixel() is idempotent: the script tag is injected at most once per
 *   page and PageView fires exactly once.
 * - fbp / fbc are read from the cookies Meta itself writes; _fbc is created from
 *   fbclid when Meta's script has not written it yet, so click attribution is
 *   kept for the events fired on this page.
 * - event_id is generated for the conversion events so a future Conversions API
 *   integration can deduplicate server-side events against these browser ones.
 */

const FALLBACK_PIXEL_ID = "1862617571416646";

const PIXEL_ID = (import.meta.env.VITE_PIXEL_ID ?? "").trim() || FALLBACK_PIXEL_ID;

export const PIXEL_ID_IN_USE = PIXEL_ID;

type Fbq = ((...args: unknown[]) => void) & {
  queue?: unknown[];
  callMethod?: unknown;
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const TRAFFIC_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "fbclid",
] as const;

const TRAFFIC_STORAGE_KEY = "lp:traffic";

let initialized = false;
let viewContentSent = false;
let vslArrivalSent = false;

/* ------------------------------------------------------------------ */
/* cookies                                                            */
/* ------------------------------------------------------------------ */

export function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const target = `${name}=`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(target)) {
      return decodeURIComponent(trimmed.slice(target.length));
    }
  }
  return undefined;
}

function writeCookie(name: string, value: string, days: number): void {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`;
}

/**
 * Meta writes _fbp / _fbc itself. We only backfill _fbc from fbclid when it is
 * still missing, so the click id is available to the very first events.
 */
export function ensureBrowserInfoCookies(): { fbp?: string; fbc?: string } {
  const fbclid = getTrafficParams()["fbclid"];
  if (fbclid && !readCookie("_fbc")) {
    // Meta's own format: "fbc.<version>.<fbclid>"
    writeCookie("_fbc", `fbc.2.${fbclid}`, 180);
  }
  const fbp = readCookie("_fbp");
  const fbc = readCookie("_fbc");
  return {
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };
}

/* ------------------------------------------------------------------ */
/* traffic parameters (UTM + fbclid)                                  */
/* ------------------------------------------------------------------ */

export function captureTrafficParams(search: string = window.location.search): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(search);
  const found: Record<string, string> = {};
  for (const key of TRAFFIC_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  if (Object.keys(found).length === 0) return;
  try {
    const previous = JSON.parse(sessionStorage.getItem(TRAFFIC_STORAGE_KEY) ?? "{}") as Record<
      string,
      string
    >;
    const merged = { ...previous, ...found };
    sessionStorage.setItem(TRAFFIC_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    /* storage unavailable (private mode): parameters still work for this page view */
  }
}

export function getTrafficParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const stored = sessionStorage.getItem(TRAFFIC_STORAGE_KEY);
    if (stored) return JSON.parse(stored) as Record<string, string>;
  } catch {
    /* ignore malformed storage */
  }
  const params = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  for (const key of TRAFFIC_KEYS) {
    const value = params.get(key);
    if (value) found[key] = value;
  }
  return found;
}

/* ------------------------------------------------------------------ */
/* init                                                              */
/* ------------------------------------------------------------------ */

/** Meta's official base code, injected at most once. */
function injectBaseCode(): void {
  if (window.fbq) return;
  const n: Fbq = function (...args: unknown[]) {
    const self = n as Fbq & { callMethod?: (...a: unknown[]) => void };
    if (self.callMethod) self.callMethod.apply(self, args);
    else (n.queue ??= []).push(args);
  };
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  n.queue = [];
  window._fbq = n;
  window.fbq = n;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  const first = document.getElementsByTagName("script")[0];
  if (first?.parentNode) {
    first.parentNode.insertBefore(script, first);
  } else {
    // No script tag on the page yet: head is the only safe anchor.
    (document.head ?? document.documentElement).appendChild(script);
  }
}

export function initMetaPixel(): void {
  if (initialized || typeof window === "undefined" || typeof document === "undefined") return;
  initialized = true;

  captureTrafficParams();
  ensureBrowserInfoCookies();

  if (!PIXEL_ID) {
    console.warn("[pixel] VITE_PIXEL_ID is empty: the Meta Pixel will not load.");
    return;
  }

  injectBaseCode();
  window.fbq?.("init", PIXEL_ID);
  window.fbq?.("track", "PageView");
}

/** True while the Pixel is able to receive events. */
export function isPixelReady(): boolean {
  return typeof window !== "undefined" && typeof window.fbq === "function" && Boolean(PIXEL_ID);
}

/** <noscript> fallback address, rendered server-side in the root shell. */
export function pixelNoscriptSrc(): string {
  return `https://www.facebook.com/tr?id=${encodeURIComponent(PIXEL_ID)}&ev=PageView&noscript=1`;
}

/* ------------------------------------------------------------------ */
/* events                                                            */
/* ------------------------------------------------------------------ */

function newEventId(): string {
  const cryptoObj = typeof crypto !== "undefined" ? crypto : undefined;
  if (cryptoObj?.randomUUID) return cryptoObj.randomUUID();
  return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

/**
 * Meta validates event names: the standard ones must go through `track`, and
 * anything else through `trackCustom`, otherwise the Pixel logs a warning and
 * the event is not classified properly in Events Manager.
 */
const STANDARD_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "InitiateCheckout",
  "AddToCart",
  "Purchase",
  "Lead",
  "CompleteRegistration",
  "Search",
  "Contact",
]);

/**
 * Fires one Pixel event. `customData` is the event payload; `eventId` is the
 * deduplication id shared with a Conversions API integration.
 */
export function trackPixelEvent(
  eventName: string,
  customData: Record<string, unknown> = {},
  eventId: string = newEventId(),
): string {
  const fbq = typeof window !== "undefined" ? window.fbq : undefined;
  if (!fbq) return eventId;
  const info = ensureBrowserInfoCookies();
  const traffic = getTrafficParams();
  const method = STANDARD_EVENTS.has(eventName) ? "track" : "trackCustom";
  fbq(method, eventName, { ...traffic, ...info, ...customData }, { eventID: eventId });
  return eventId;
}

export function trackViewContent(customData: Record<string, unknown> = {}): void {
  if (viewContentSent) return;
  viewContentSent = true;
  trackPixelEvent("ViewContent", customData);
}

export function trackVslArrival(customData: Record<string, unknown> = {}): void {
  if (vslArrivalSent) return;
  vslArrivalSent = true;
  trackPixelEvent("VSL_Arrival", customData);
}

/** Test helper: lets a unit test re-arm the one-shot flags. */
export function __resetPixelOnceFlags(): void {
  viewContentSent = false;
  vslArrivalSent = false;
}
