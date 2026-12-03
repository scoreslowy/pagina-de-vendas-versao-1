/**
 * Copy and offer facts for the landing page.
 *
 * The product is a digital guide (video tutorials). It is NOT the game, it is
 * NOT official and it is NOT published by Rockstar Games. Every section of the
 * page has to stay consistent with that.
 */

export const OFFER = {
  name: "Guía GTA VI en Móvil",
  tagline: "Aprende con un tutorial visual, paso a paso",
  price: "$49.99 MXN",
  format: "Acceso digital (tutorial en video + juego mobile)",
} as const;

/**
 * Illustration of the method: a phone with the on-screen controls the guide
 * configures. Stored in the project's asset bucket (see
 * src/assets/metodo-phone.asset.json).
 */
export const METHOD_IMAGE_URL = "/metodo-phone.png";

/**
 * The disclosure that must sit next to the price and next to every purchase
 * button. Keep it legible: it is the sentence that tells the buyer what they
 * are actually paying for.
 */
export const DISCLOSURE_SHORT =
  "juego mobile GTA VI.";

/** Longer legal notice for the footer. */
export const DISCLOSURE_LONG =
  "Juego mobile GTA VI";
