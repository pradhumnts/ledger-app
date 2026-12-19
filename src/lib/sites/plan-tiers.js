import { appleSitePlan } from "./apple-plans.js";
import { STANDARD_SERVICE_PAGES } from "./service-pages.js";
import { webSitePlan } from "./web-plans.js";

/**
 * Plan tiers, lowest first. Yearly prices: Basic ₹1,499, Standard ₹2,499,
 * Premium ₹4,999. Play still uses one `website` product with base plans;
 * web Razorpay and Apple use their own product / plan ids. Standard base
 * plans are `standard-*`; Standard with 4 or 8 service pages is
 * `standard4-*` / `standard8-*`. Premium is `premium-*` (web/Play) or the
 * Apple / web catalog entries.
 */
export const SITE_TIERS = ["basic", "standard", "premium"];

const STANDARD_PLAN_ID = /^standard\d*-/;
const PREMIUM_PLAN_ID = /^premium/;

function isStandardPlanId(id) {
  const listed = String(process.env.SITES_STANDARD_BASE_PLAN_IDS || "").trim();
  if (!listed) return STANDARD_PLAN_ID.test(id);
  return listed
    .split(",")
    .map((item) => item.trim())
    .includes(id);
}

function isPremiumPlanId(id) {
  const listed = String(process.env.SITES_PREMIUM_BASE_PLAN_IDS || "").trim();
  if (!listed) return PREMIUM_PLAN_ID.test(id);
  return listed
    .split(",")
    .map((item) => item.trim())
    .includes(id);
}

/** Whether `tier` includes `min`'s features (a higher tier includes lower ones). */
export function tierAtLeast(tier, min) {
  const have = SITE_TIERS.indexOf(tier);
  return have >= 0 && have >= SITE_TIERS.indexOf(min);
}

/** Tier of a Play base plan id, App Store product id, or web Razorpay plan id. */
export function planTier(basePlanId) {
  const id = String(basePlanId || "");
  const apple = appleSitePlan(id);
  if (apple) return apple.tier;
  // When Play remaps Standard ids via env, skip the shared web catalog names
  // so the override still wins for `standard-yearly` style ids.
  if (!String(process.env.SITES_STANDARD_BASE_PLAN_IDS || "").trim()) {
    const web = webSitePlan(id);
    if (web) return web.tier;
  }
  if (isPremiumPlanId(id)) return "premium";
  return isStandardPlanId(id) ? "standard" : "basic";
}

/**
 * Service pages a plan includes: none on Basic, 1 on Standard (or Apple
 * default), 4 or 8 on the bigger Standard plans, and Standard's default on
 * Premium until Premium gets its own page allotment.
 */
export function planPages(basePlanId) {
  const id = String(basePlanId || "");
  const tier = planTier(id);
  if (tier === "basic") return 0;
  const apple = appleSitePlan(id);
  if (apple) return apple.pages || STANDARD_SERVICE_PAGES;
  const web = webSitePlan(id);
  if (web) return web.pages ?? (tier === "premium" ? STANDARD_SERVICE_PAGES : 0);
  if (tier === "premium") return STANDARD_SERVICE_PAGES;
  if (tier !== "standard") return 0;
  const match = /^standard(\d+)-/.exec(id);
  return match ? Number(match[1]) : STANDARD_SERVICE_PAGES;
}
