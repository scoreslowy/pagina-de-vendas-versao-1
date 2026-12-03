import { useState } from "react";

import { DISCLOSURE_LONG, OFFER } from "@/lib/offer";

const YEAR = new Date().getFullYear();

/**
 * Footer: the full commercial and legal notice. The short version of the same
 * disclosure also sits next to the price and every purchase button.
 */
export function Footer() {
  const [open, setOpen] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-brand-ink px-5 pb-28 pt-12 sm:px-8 sm:pb-10">
      <div className="mx-auto w-full max-w-3xl">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-brand-blue">
          {OFFER.name}
        </p>

        <div className="mt-4 text-xs leading-relaxed text-white/55 sm:text-[13px]">
          <p className="mt-3">
            Los pagos se procesan en el checkout de ggCheckout. Las condiciones de reembolso, los
            métodos de pago disponibles y el comprobante de compra los entrega ese checkout al
            finalizar el pago.
          </p>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="mt-4 inline-flex items-center gap-1 rounded-sm font-medium text-brand-lilac underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
          >
            {open ? "" : ""}
          </button>
          {open ? (
            <p className="mt-2 border-l-2 border-brand-lilac/40 pl-3 text-white/45">
              {DISCLOSURE_LONG}
            </p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
