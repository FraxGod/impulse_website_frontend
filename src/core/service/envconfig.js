// Values come from the local env file (see .env.example). Vite only exposes variables prefixed with VITE_.
// Anything here is bundled into the browser, so it is visible to every visitor.
const e = import.meta.env;

export const env = {
  apiHost: e.VITE_API_HOST,
  frontUrl: e.VITE_FRONT_URL,
  upload_preset: e.VITE_CLOUDINARY_UPLOAD_PRESET,
  cloud_name: e.VITE_CLOUDINARY_CLOUD_NAME,
  RECAPTCHA_KEY: e.VITE_RECAPTCHA_KEY,
  V3CAPTCHAKEY: e.VITE_RECAPTCHA_V3_KEY,
  SITE_URL: e.VITE_SITE_URL,
  PINATA_API_KEY: e.VITE_PINATA_API_KEY,
  PINATA_SECRET_KEY: e.VITE_PINATA_SECRET_KEY,
  PINATA_JWT: e.VITE_PINATA_JWT,
};
