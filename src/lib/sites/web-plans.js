/**
 * Yearly website plans sold on moneykitapp.com via Razorpay Subscriptions.
 * `basePlanId` is what we store on site_subscriptions.base_plan_id so
 * planTier() / planPages() resolve the same way as store purchases.
 * Razorpay plan ids come from env (created in the Razorpay dashboard).
 */
export const WEB_SITE_PLANS = {
  "basic-yearly": {
    tier: "basic",
    pages: 0,
    amountRupees: 1499,
    name: "Basic",
    tagline: "Show your business on the internet.",
  },
  "standard-yearly": {
    tier: "standard",
    pages: 1,
    amountRupees: 2499,
    name: "Standard",
    tagline: "Service pages, offers and Google reviews.",
  },
  "premium-yearly": {
    tier: "premium",
    pages: 8,
    amountRupees: 4999,
    name: "Premium",
    tagline: "Custom domain, business card and more.",
  },
};

export const WEB_SITE_PLAN_IDS = Object.keys(WEB_SITE_PLANS);

export function webSitePlan(basePlanId) {
  return WEB_SITE_PLANS[String(basePlanId || "")] || null;
}

/** Razorpay dashboard plan id → our base_plan_id. */
export function webPlanFromRazorpayPlanId(razorpayPlanId) {
  const id = String(razorpayPlanId || "").trim();
  if (!id) return null;
  const map = {
    [String(process.env.RAZORPAY_PLAN_BASIC || "").trim()]: "basic-yearly",
    [String(process.env.RAZORPAY_PLAN_STANDARD || "").trim()]: "standard-yearly",
    [String(process.env.RAZORPAY_PLAN_PREMIUM || "").trim()]: "premium-yearly",
  };
  const basePlanId = map[id];
  return basePlanId ? { basePlanId, ...WEB_SITE_PLANS[basePlanId] } : null;
}

/** Our tier → Razorpay plan id from env. */
export function razorpayPlanIdForTier(tier) {
  const key = {
    basic: "RAZORPAY_PLAN_BASIC",
    standard: "RAZORPAY_PLAN_STANDARD",
    premium: "RAZORPAY_PLAN_PREMIUM",
  }[tier];
  if (!key) return "";
  return String(process.env[key] || "").trim();
}

export function basePlanIdForTier(tier) {
  const id = `${tier}-yearly`;
  return WEB_SITE_PLANS[id] ? id : "";
}

export function razorpaySubscriptionToken(subscriptionId) {
  return `razorpay:${String(subscriptionId || "").trim()}`;
}

export function razorpaySubscriptionId(purchaseToken) {
  const token = String(purchaseToken || "");
  return token.startsWith("razorpay:") ? token.slice("razorpay:".length) : "";
}
