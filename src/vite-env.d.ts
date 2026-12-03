/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Meta Pixel ID, read from .env at the project root. */
  readonly VITE_PIXEL_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
