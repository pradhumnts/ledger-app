/**
 * Full-page card templates. Free shops use `moneykit`. Paid templates are the
 * business-type layouts from design-previews/business-cards.html — same content
 * model, different page chrome.
 */

export const FREE_CARD_THEME = "moneykit";

export const CARD_TEMPLATES = {
  moneykit: {
    id: "moneykit",
    label: "MoneyKit",
    category: "Free",
    free: true,
    themeColor: "#062D1A",
  },
  salon: {
    id: "salon",
    label: "Soft editorial",
    category: "Salon & beauty",
    free: false,
    themeColor: "#f6efe8",
  },
  clinic: {
    id: "clinic",
    label: "Calm and trustworthy",
    category: "Doctor & clinic",
    free: false,
    themeColor: "#0e4d50",
  },
  firm: {
    id: "firm",
    label: "Quiet authority",
    category: "CA, lawyer & consultant",
    free: false,
    themeColor: "#0f1013",
  },
  cafe: {
    id: "cafe",
    label: "Warm and appetising",
    category: "Café & restaurant",
    free: false,
    themeColor: "#f3eadb",
  },
  estate: {
    id: "estate",
    label: "Sharp and confident",
    category: "Real estate & sales",
    free: false,
    themeColor: "#ffffff",
  },
  fit: {
    id: "fit",
    label: "Bold and high-energy",
    category: "Fitness & coaching",
    free: false,
    themeColor: "#0a0a0a",
  },
  glam: {
    id: "glam",
    label: "Mirror glam",
    category: "Makeup & parlour",
    free: false,
    themeColor: "#1a0f14",
  },
  spa: {
    id: "spa",
    label: "Quiet calm",
    category: "Spa & wellness",
    free: false,
    themeColor: "#eef3ef",
  },
  bridal: {
    id: "bridal",
    label: "Royal bridal",
    category: "Bridal & mehndi",
    free: false,
    themeColor: "#2a0d14",
  },
  blush: {
    id: "blush",
    label: "Rose studio",
    category: "Nails & lashes",
    free: false,
    themeColor: "#fdf4f5",
  },
  velvet: {
    id: "velvet",
    label: "Noir atelier",
    category: "Hair & skin studio",
    free: false,
    themeColor: "#14110f",
  },
  boutique: {
    id: "boutique",
    label: "Editorial rack",
    category: "Fashion & boutique",
    free: false,
    themeColor: "#f7f4ef",
  },
  jewel: {
    id: "jewel",
    label: "Midnight gold",
    category: "Jewellery",
    free: false,
    themeColor: "#0c1220",
  },
  shop: {
    id: "shop",
    label: "Neighbourhood desk",
    category: "Local business",
    free: false,
    themeColor: "#eef1f6",
  },
};

/** @deprecated use CARD_TEMPLATES — kept so older imports still resolve. */
export const CARD_THEMES = CARD_TEMPLATES;
export const DEFAULT_CARD_THEME = FREE_CARD_THEME;

export const CARD_TEMPLATE_IDS = Object.keys(CARD_TEMPLATES);

export function resolveCardTemplate(theme) {
  if (CARD_TEMPLATES[theme]) return theme;
  // Legacy colour themes → free MoneyKit layout.
  if (theme === "midnight" || theme === "emerald" || theme === "plum" || theme === "graphite") {
    return FREE_CARD_THEME;
  }
  return FREE_CARD_THEME;
}

export function isFreeCardTheme(theme) {
  const id = resolveCardTemplate(theme);
  return CARD_TEMPLATES[id]?.free === true;
}

export function cardThemeColor(theme) {
  return CARD_TEMPLATES[resolveCardTemplate(theme)]?.themeColor || "#062D1A";
}
