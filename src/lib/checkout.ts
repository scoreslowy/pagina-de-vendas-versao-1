import { getTrafficParams } from "@/lib/pixel";

/** Official checkout of this offer. Every purchase CTA must use it. */
export const CHECKOUT_URL = "https://ggcheckout.app/checkout/v5/hzUzZOcWlzL9T7OYSqYp0W";

/**
 * The checkout was opened in a real browser before this price went on the page:
 * it charges 49.99 in MXN ("Pay $ 49.99", currency MXN). Do not change either
 * value without checking the checkout again.
 */
export const PRICE_AMOUNT = "49.99";
export const PRICE_CURRENCY = "MXN";
export const PRICE_LABEL = `$${PRICE_AMOUNT} ${PRICE_CURRENCY}`;

/**
 * Checkout link with the visitor's traffic parameters preserved
 * (utm_source, utm_medium, utm_campaign, utm_content, utm_term, fbclid).
 * Existing parameters on the base URL win, and nothing is ever dropped.
 */
export function buildCheckoutUrl(base: string = CHECKOUT_URL): string {
  const traffic = getTrafficParams();
  const url = new URL(base);
  for (const [key, value] of Object.entries(traffic)) {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value);
  }
  return url.toString();
}
