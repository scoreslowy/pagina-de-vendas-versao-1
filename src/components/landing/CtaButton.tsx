import { useEffect, useRef, useState } from "react";

import { buildCheckoutUrl, CHECKOUT_URL, PRICE_AMOUNT, PRICE_CURRENCY } from "@/lib/checkout";
import { trackPixelEvent } from "@/lib/pixel";
import { cn } from "@/lib/utils";

/** Checkout href with the visitor's UTMs and fbclid, resolved after mount. */
export function useCheckoutHref(): string {
  const [href, setHref] = useState(CHECKOUT_URL);
  useEffect(() => {
    setHref(buildCheckoutUrl());
  }, []);
  return href;
}

type CtaButtonProps = {
  label: string;
  /** Where on the page this button lives, sent with the event. */
  location: string;
  className?: string;
  size?: "md" | "lg";
};

/**
 * Purchase CTA.
 *
 * - Navigation is never blocked waiting for analytics: the anchor is a plain
 *   link and the Pixel calls only push into the local queue.
 * - Double clicks are swallowed for 1.5 s so one tap cannot fire two events.
 * - CTA_Click and InitiateCheckout are sent with their own event_id.
 */
export function CtaButton({ label, location, className, size = "lg" }: CtaButtonProps) {
  const href = useCheckoutHref();
  const lockRef = useRef(false);

  function handleClick() {
    if (lockRef.current) return;
    lockRef.current = true;
    window.setTimeout(() => {
      lockRef.current = false;
    }, 1500);

    trackPixelEvent("CTA_Click", { cta_location: location, cta_label: label });
    trackPixelEvent("InitiateCheckout", {
      value: Number(PRICE_AMOUNT),
      currency: PRICE_CURRENCY,
      cta_location: location,
    });
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cta={location}
      className={cn(
        "bg-brand-gradient inline-flex w-full items-center justify-center gap-2 rounded-full font-display font-semibold uppercase tracking-wide text-brand-ink shadow-glow transition duration-150 hover:brightness-110 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue",
        size === "lg" ? "px-7 py-4 text-base sm:text-lg" : "px-5 py-3 text-sm",
        className,
      )}
    >
      {label}
    </a>
  );
}
