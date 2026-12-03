import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, CreditCard, FileText, PlayCircle, ShieldCheck, Smartphone, X, Zap } from "lucide-react";

import { CtaButton } from "@/components/landing/CtaButton";
import { Faq } from "@/components/landing/Faq";
import { Footer } from "@/components/landing/Footer";
import { WistiaPlayer } from "@/components/landing/WistiaPlayer";
import { PRICE_LABEL } from "@/lib/checkout";
import { initMetaPixel, trackViewContent } from "@/lib/pixel";
import { DISCLOSURE_SHORT, METHOD_IMAGE_URL, OFFER } from "@/lib/offer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `GTA VI en Móvil | Aprende a jugarlo en tu celular por ${PRICE_LABEL}`,
      },
      {
        name: "description",
        content:
          "digital en video con  paso a paso para configurar el acceso a GTA VI desde tu celular. Incluye tutorial y guía escrita. Acceso digital por " +
          PRICE_LABEL +
          ".",
      },
      { property: "og:type", content: "website" },
      { property: "og:title", content: " GTA VI en Móvil" },
      {
        property: "og:description",
        content:
          "Aprende a configurar el acceso desde tu celular con una guía en video y pasos fáciles de seguir. Acceso digital por " +
          PRICE_LABEL +
          ".",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "GTA VI en Móvil" },
      {
        name: "twitter:description",
        content:
          "Guía en video y paso a paso escrito para configurar el acceso a GTA VI desde tu celular. " +
          PRICE_LABEL +
          ".",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  useEffect(() => {
    initMetaPixel();
    trackViewContent({ content_name: OFFER.name, content_category: "Juego-digital" });
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Hero />
      <Features />
      <Benefits />
      <OfferSection />
      <MethodShowcase />
      <SocialProof />
      <Faq />
      <FinalCta />
      <Footer />
      <StickyCta />
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <header className="hero-glow relative overflow-hidden px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <div className="mx-auto w-full max-w-3xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-blue">
          <PlayCircle size={14} aria-hidden="true" />
          juego mobile digital · entrega inmediata
        </p>

        <h1 className="mt-5 font-display text-[2.1rem] font-bold leading-[1.08] sm:text-6xl">
          Aprende a configurar <span className="text-gradient-brand">GTA VI desde tu celular</span>,
          paso a paso
        </h1>

        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-lg">
          Sigue una juego mobile y sencilla para configurar el acceso al juego desde tu celular.
          Recibirás un tutorial en video y una juego para celular por {PRICE_LABEL}.
        </p>

        <div className="mt-8">
          <WistiaPlayer />
        </div>

        <div className="mt-6 max-w-md">
          <CtaButton label="Quiero acceder ahora" location="hero" />
        </div>
      </div>
    </header>
  );
}

const FEATURES = [
  {
    icon: PlayCircle,
    title: "Video tutorial completo",
    body: "Sigue paso a paso y avanza a tu propio ritmo.",
  },
  {
    icon: FileText,
    title: "Paso a paso escrito",
    body: "Juego cuando quieras y vuelve a los pasos fácilmente.",
  },
  {
    icon: ShieldCheck,
    title: "Requisitos publicados",
    body: "Conoce los requisitos y prepara tu equipo antes de comenzar.",
  },
  {
    icon: Zap,
    title: "Acceso digital",
    body: "Recibe tu material digital después de confirmar el pago.",
  },
  {
    icon: Smartphone,
    title: "Pensado para el celular",
    body: "para todos los celulares.",
  },
  {
    icon: CreditCard,
    title: "Pago en pesos",
    body: "Compra en pesos mexicanos mediante la página de pago.",
  },
] as const;

function Features() {
  return (
    <section className="border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Lo que <span className="text-gradient-brand">recibes</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/60 sm:text-base">
          Todo lo que necesitas para seguir el tutorial con claridad, desde el primer paso.
        </p>

        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <li
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-brand-ink-soft/60 p-5 transition-colors hover:border-brand-blue/40"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-brand-pink">
                <feature.icon size={18} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{feature.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{feature.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const RECEIVES = [
  "Tutorial en video con juego para paso a paso",
  "juego todas etapa",
  "Lista de requisitos para preparar tu dispositivo",
  "Acceso digital después de confirmar el pago",
];

const NEEDS = [
  "Acceso para descargar juego por internet",
  "Un celular compatible para seguir el método",
];

const NOT_INCLUDED = [
  "El videojuego",
  "Consolas, PC",
  "Compatibilidad  con todos los computadores",
];

function Benefits() {
  return (
    <section className="border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          Cómo <span className="text-gradient-brand">funciona</span>
        </h2>

        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-brand-blue/25 bg-brand-ink-soft/60 p-5">
            <h3 className="font-display text-lg font-semibold text-brand-blue">Qué recibes</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {RECEIVES.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-lilac/25 bg-brand-ink-soft/60 p-5">
            <h3 className="font-display text-lg font-semibold text-brand-lilac">
              Qué necesitas tener
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {NEEDS.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand-lilac" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-pink/25 bg-brand-ink-soft/60 p-5">
            <h3 className="font-display text-lg font-semibold text-brand-pink">Qué NO incluye</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {NOT_INCLUDED.map((item) => (
                <li key={item} className="flex gap-2">
                  <X size={16} className="mt-0.5 shrink-0 text-brand-pink" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 max-w-md">
          <CtaButton label="Quiero acceder ahora" location="beneficios" />
          <p className="mt-3 text-[13px] leading-snug text-white/55">{DISCLOSURE_SHORT}</p>
        </div>
      </div>
    </section>
  );
}

function OfferSection() {
  return (
    <section className="border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-2xl">
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-brand-ink-card/70 shadow-glow-blue">
          <div className="bg-brand-gradient h-1.5 w-full" aria-hidden="true" />
          <div className="p-6 sm:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-blue">
              La oferta
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{OFFER.name}</h2>
            <p className="mt-2 text-sm text-white/65">{OFFER.format}</p>

            <div className="mt-6 flex items-end gap-2">
              <span className="font-display text-4xl font-bold sm:text-5xl">{PRICE_LABEL}</span>
              <span className="pb-1 text-xs text-white/45">pago único</span>
            </div>

            <p className="mt-3 text-[13px] leading-snug text-white/55">{DISCLOSURE_SHORT}</p>

            <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/70">
              {RECEIVES.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-brand-blue" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <CtaButton label="Obtener acceso" location="oferta" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MethodShowcase() {
  return (
    <section className="border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto grid w-full max-w-4xl items-center gap-8 lg:grid-cols-2">
        <div className="flex justify-center">
          <img
            src={METHOD_IMAGE_URL}
            width={353}
            height={150}
            loading="lazy"
            decoding="async"
            alt="Celular mostrando el método con los controles en pantalla"
            className="h-auto w-full max-w-sm rounded-2xl border border-white/10 object-contain"
          />
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Así se ve el <span className="text-gradient-brand">método</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/65">
            Aprende con una explicación visual, paso a paso: qué abrir, qué configurar y en qué
            orden. Puedes juegar desde tu celular.
          </p>
          <div className="mt-6 max-w-md">
            <CtaButton label="Quiero acceder ahora" location="metodo" />
            <p className="mt-3 text-[13px] leading-snug text-white/55">{DISCLOSURE_SHORT}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="border-t border-white/8 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto w-full max-w-4xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/25 bg-brand-blue/10 px-3 py-1.5 text-[11px] font-semibold text-brand-blue">
            <ShieldCheck size={14} aria-hidden="true" />
            Opinión de comprador
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
            Lo que dicen <span className="text-gradient-brand">nuestros clientes</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/60 sm:text-base">
            Experiencias compartidas por compradores de la guía.
          </p>
        </div>

        <article className="mx-auto mt-8 max-w-2xl rounded-2xl border border-white/10 bg-brand-ink-soft/55 p-6 shadow-lg shadow-black/10 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gradient font-display text-sm font-bold text-brand-ink">
                C
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-white">Comprador</p>
                <p className="text-xs text-white/45">Opinión compartida</p>
              </div>
            </div>
            <span className="font-display text-4xl leading-none text-brand-pink/60" aria-hidden="true">“</span>
          </div>
          <p className="mt-5 text-sm leading-7 text-white/75 sm:text-base">
            ¡Me gustó muchísimo! Es igualito al de PS5. Jugué en mi Samsung Galaxy A54 y pensé que se
            iba a sobrecalentar muchísimo, pero me sorprendió. ¡Felicitaciones por la optimización del
            juego para celulares! ¡Me encantó! La instalación fue muy sencilla y me gustó muchísimo
            poder jugar directamente desde mi celular.
          </p>
        </article>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="hero-glow border-t border-white/8 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto w-full max-w-2xl text-center">
        <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">
          Empieza hoy con la <span className="text-gradient-brand">guía completa</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm text-white/65 sm:text-base">
          Accede al tutorial en video y a la jeugo por {PRICE_LABEL}. Prepara tu celular
          y los servicios compatibles.
        </p>
        <div className="mx-auto mt-8 max-w-md">
          <CtaButton label="Quiero comenzar ahora" location="final" />
          <p className="mt-3 text-left text-[13px] leading-snug text-white/55">
            {DISCLOSURE_SHORT}
          </p>
        </div>
      </div>
    </section>
  );
}

/** Mobile-only bar that follows the visitor after the first fold. */
function StickyCta() {
  const [show, setShow] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    function onScroll() {
      if (doneRef.current) return;
      if (window.scrollY > 520) {
        doneRef.current = true;
        setShow(true);
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/12 bg-brand-ink/95 px-4 py-3 backdrop-blur-sm sm:hidden">
      <div className="flex items-center gap-3">
        <div className="min-w-0">
          <p className="font-display text-base font-bold leading-none">{PRICE_LABEL}</p>
          <p className="mt-1 text-[10px] leading-tight text-white/50">
            Juego para celular.
          </p>
        </div>
        <CtaButton
          label="Acceder ahora"
          location="barra-fija"
          size="md"
          className="w-auto flex-1 shrink-0 px-4 py-3 text-xs"
        />
      </div>
    </div>
  );
}
