import { useState } from "react";

import { CHECKOUT_URL } from "@/lib/checkout";

const FAQS: ReadonlyArray<{ q: string; a: string }> = [
  {
    q: "¿Qué incluye el producto?",
    a: "Recibes una digital con un tutorial en video, instrucciones visuales paso a paso y una guía juego para descarregar, los equipos y los servicios compatibles se obtienen por separado.",
  },
  {
    q: "¿Cómo recibo mi compra?",
    a: "Tu Recibes es digital. Una vez confirmado el pago, recibirás el acceso mediante el canal indicado al finalizar la compra. ¡Podrás consultar!",
  },
  {
    q: "¿Cómo funciona?",
    a: "Reproduce el tutorial, sigue las instrucciones en el orden indicado y consulta la. El contenido te acompaña durante la configuración del método.",
  },
  {
    q: "¿Es compatible con mi dispositivo?",
    a: "La compatibilidad depende del modelo de celular y de los servicios o equipos requeridos por el método. dispositivo y tu configuración sean compatibles.",
  },
  {
    q: "¿Qué necesito para utilizarlo?",
    a: "Necesitas un celular ",
  },
  {
    q: "¿Qué métodos de pago están disponibles?",
    a: "La página de pago muestra las opciones disponibles en pesos mexicanos al momento de tu compra. Elige el método que te resulte más cómodo entre las opciones habilitadas.",
  },
  {
    q: "¿Cómo puedo contactar con soporte?",
    a: "Encontrarás el canal de atención en tu comprobante de compra y en la página de pago. Comparte los datos de tu pedido para que el equipo pueda ayudarte.",
  },
  {
    q: "¿Puedo consultar la guía y seguir los pasos desde mi celular?",
    a: "¡Sí! El tutorial y la game son digitales y puedes consultarlos desde tu celular. La posibilidad de jugar depende de que tu teléfono",
  },
];

/** Accordion with clear product details and practical compatibility guidance. */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-3xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Preguntas <span className="text-gradient-brand">frecuentes</span>
        </h2>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-xl border border-white/10 bg-brand-ink-soft/70"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:px-5"
                >
                  <span className="font-display text-base font-semibold sm:text-lg">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-brand-blue transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                  >
                    +
                  </span>
                </button>
                {isOpen ? (
                  <p
                    id={`faq-panel-${index}`}
                    className="border-t border-white/10 px-4 py-4 text-sm leading-relaxed text-white/70 sm:px-5"
                  >
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-white/45">
          ¿Te queda una duda antes de pagar? Escríbenos desde el{" "}
          <a
            href={CHECKOUT_URL}
            className="text-brand-blue underline underline-offset-4 hover:text-brand-lilac"
          >
            checkout
          </a>{" "}
          antes de completar la compra.
        </p>
      </div>
    </section>
  );
}
