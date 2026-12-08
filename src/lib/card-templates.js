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
