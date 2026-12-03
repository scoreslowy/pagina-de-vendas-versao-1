import { beforeEach, describe, expect, it, vi } from "vitest";

const PIXEL_ID = "1862617571416646";
const CHECKOUT = "https://ggcheckout.app/checkout/v5/hzUzZOcWlzL9T7OYSqYp0W";

type QueueEntry = unknown[];

function queue(): QueueEntry[] {
  const fbq = window.fbq as unknown as { queue?: QueueEntry[] };
  return fbq?.queue ?? [];
}

function eventsSent(): string[] {
  return queue()
    .filter((entry) => entry[0] === "track" || entry[0] === "trackCustom")
    .map((entry) => String(entry[1]));
}

async function freshPixel() {
  vi.resetModules();
  return import("@/lib/pixel");
}

beforeEach(() => {
  // The Pixel module keeps its "already started" flag at module scope, so every
  // test needs a clean window, a clean document and a fresh import.
  delete (window as unknown as Record<string, unknown>)["fbq"];
  delete (window as unknown as Record<string, unknown>)["_fbq"];
  document.querySelectorAll("script").forEach((node) => {
    if (node.src.includes("fbevents.js")) node.remove();
  });
  sessionStorage.clear();
  document.cookie = "_fbc=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
});

describe("Meta Pixel init", () => {
  it("inits with the project pixel id and fires PageView exactly once", async () => {
    const pixel = await freshPixel();

    pixel.initMetaPixel();
    pixel.initMetaPixel();
    pixel.initMetaPixel();

    expect(queue()[0]).toEqual(["init", PIXEL_ID]);
    expect(eventsSent().filter((name) => name === "PageView")).toHaveLength(1);
  });

  it("injects the fbevents.js script only once", async () => {
    const pixel = await freshPixel();

    pixel.initMetaPixel();
    pixel.initMetaPixel();

    const tags = Array.from(document.querySelectorAll("script")).filter((node) =>
      node.src.includes("connect.facebook.net"),
    );
    expect(tags).toHaveLength(1);
  });

  it("never fires Purchase from the landing page", async () => {
    const pixel = await freshPixel();

    pixel.initMetaPixel();
    pixel.trackViewContent({ content_name: "Guía GTA VI en Móvil" });
    pixel.trackViewContent({ content_name: "Guía GTA VI en Móvil" });
    pixel.trackVslArrival({ media_id: "1mpu058aiy" });
    pixel.trackVslArrival({ media_id: "1mpu058aiy" });

    expect(eventsSent()).toEqual(["PageView", "ViewContent", "VSL_Arrival"]);
    expect(eventsSent()).not.toContain("Purchase");
    expect(eventsSent()).not.toContain("Lead");
  });

  it("creates the _fbc cookie from fbclid so the click is attributed", async () => {
    const pixel = await freshPixel();

    pixel.captureTrafficParams("?fbclid=iwAR123abc&utm_source=meta");
    pixel.initMetaPixel();

    expect(document.cookie).toContain("_fbc=");
    expect(pixel.getTrafficParams()).toMatchObject({
      fbclid: "iwAR123abc",
      utm_source: "meta",
    });
  });
});

describe("checkout link", () => {
  it("keeps every traffic parameter on the checkout url", async () => {
    const pixel = await freshPixel();
    const { buildCheckoutUrl } = await import("@/lib/checkout");

    pixel.captureTrafficParams(
      "?utm_source=meta&utm_medium=cpc&utm_campaign=mx-guia&utm_content=v1&utm_term=guia-gta&fbclid=abc123",
    );

    const url = new URL(buildCheckoutUrl(CHECKOUT));
    expect(url.origin + url.pathname).toBe(new URL(CHECKOUT).origin + new URL(CHECKOUT).pathname);
    expect(url.searchParams.get("utm_source")).toBe("meta");
    expect(url.searchParams.get("utm_medium")).toBe("cpc");
    expect(url.searchParams.get("utm_campaign")).toBe("mx-guia");
    expect(url.searchParams.get("utm_content")).toBe("v1");
    expect(url.searchParams.get("utm_term")).toBe("guia-gta");
    expect(url.searchParams.get("fbclid")).toBe("abc123");
  });

  it("does not duplicate a parameter already present on the base url", async () => {
    const { buildCheckoutUrl } = await import("@/lib/checkout");
    const pixel = await freshPixel();

    pixel.captureTrafficParams("?utm_source=meta");

    const url = new URL(buildCheckoutUrl(`${CHECKOUT}?utm_source=tiktok`));
    expect(url.searchParams.getAll("utm_source")).toEqual(["tiktok"]);
  });
});
