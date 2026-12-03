import { useEffect, useRef } from "react";

import { trackVslArrival } from "@/lib/pixel";

const MEDIA_ID = "1mpu058aiy";
const PLAYER_SRC = "https://fast.wistia.com/player.js";
const EMBED_SRC = `https://fast.wistia.com/embed/${MEDIA_ID}.js`;
const SWATCH = `https://fast.wistia.com/embed/medias/${MEDIA_ID}/swatch`;

function loadScript(src: string, asModule = false): void {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  if (asModule) script.type = "module";
  document.head.appendChild(script);
}

/**
 * Wistia VSL.
 *
 * - The player scripts are injected on the client only, and only once, so the
 *   custom element is never defined twice.
 * - The 16:9 box is reserved before the scripts arrive, which keeps CLS at 0.
 * - VSL_Arrival fires the first time the box actually enters the viewport.
 */
export function WistiaPlayer() {
  const hostRef = useRef<HTMLDivElement>(null);
  const builtRef = useRef(false);
  const arrivedRef = useRef(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        if (!arrivedRef.current) {
          arrivedRef.current = true;
          trackVslArrival({ media_id: MEDIA_ID });
        }
        if (!builtRef.current) {
          builtRef.current = true;
          loadScript(PLAYER_SRC);
          loadScript(EMBED_SRC, true);
          const player = document.createElement("wistia-player");
          player.setAttribute("media-id", MEDIA_ID);
          player.setAttribute("aspect", "1.7777777777777777");
          host.appendChild(player);
        }
        observer.disconnect();
      },
      { rootMargin: "120px" },
    );
    observer.observe(host);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full">
      <div
        ref={hostRef}
        className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-brand-ink-soft shadow-glow"
        style={{
          backgroundImage: `url('${SWATCH}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <span className="sr-only">Reproductor de video de la guía</span>
      </div>
    </div>
  );
}
