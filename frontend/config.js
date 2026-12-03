/**
 * Lysandra frontend config.
 * Change API_BASE to your Render backend URL before deploying.
 */
window.LYSANDRA_CONFIG = {
  // e.g. "https://lysandra-api.onrender.com"
  API_BASE: "https://lysandraweb.onrender.com",

  // Telegram + contact
  TELEGRAM_JOIN: "https://t.me/lysandraapp",
  TELEGRAM_HIRE: "https://t.me/drdevsupportbot",

  // Assets (local — no external CDN dependency for core UI)
  ICON_URL: "assets/icon-256.png",
  CLOW_URL: "assets/clown-sm.jpg",

  // Used ONLY until the backend serves /api/ads (backend should own these).
  

  // Branding strings
  BRAND_NAME: "Lysandra",
  BUILDER: "Build by Dr. Dev || Dr. Hamza",
  COPYRIGHT:
    "©️ Copyright by Dr. Dev || Dr. Hamza 2026. All rights reserved.",
};
