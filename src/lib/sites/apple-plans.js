/**
 * App Store website plans (one subscription group). Apple has no base plans,
 * so each billing period is its own product. The referral products carry the
 * 10% first-year introductory offer that Play gives through `referral-10`.
 * Yearly is what we sell now: basic ₹1,499, standard ₹2,499, premium ₹4,999.
 * Older monthly / standard4 / standard8 products stay mapped so existing
 * subscribers keep the right tier until they move.
 */
export const APPLE_SITE_PLANS = {
  website_monthly: { yearly: false, referral: false, tier: "basic" },
  website_yearly: { yearly: true, referral: false, tier: "basic" },
  website_yearly_referral: { yearly: true, referral: true, tier: "basic" },
  website_standard_monthly: { yearly: false, referral: false, tier: "standard" },
  website_standard_yearly: { yearly: true, referral: false, tier: "standard" },
  website_standard_yearly_referral: { yearly: true, referral: true, tier: "standard" },
  website_standard4_monthly: { yearly: false, referral: false, tier: "standard", pages: 4 },
  website_standard4_yearly: { yearly: true, referral: false, tier: "standard", pages: 4 },
  website_standard8_monthly: { yearly: false, referral: false, tier: "standard", pages: 8 },
  website_standard8_yearly: { yearly: true, referral: false, tier: "standard", pages: 8 },
  website_premium_yearly: { yearly: true, referral: false, tier: "premium", pages: 1 },
  website_premium_yearly_referral: { yearly: true, referral: true, tier: "premium", pages: 1 },
};

export function appleSitePlan(productId) {
  return APPLE_SITE_PLANS[String(productId || "")] || null;
}
