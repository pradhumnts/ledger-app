import {
  appleOriginalId,
  appleToken,
  appStoreConfig,
  fromAppleSubscription,
  getAppleSubscription,
  verifyAppleTransaction,
} from "@/lib/app-store-api";
import {
  acknowledgePlaySubscription,
  getPlaySubscription,
  playBillingConfig,
} from "@/lib/play-developer-api";
import { activeGrant } from "@/lib/referrals/grants";
import { appleSitePlan } from "@/lib/sites/apple-plans";
import { planPages, planTier } from "@/lib/sites/plan-tiers";
import { refreshRazorpaySubscriptionRow } from "@/lib/sites/razorpay-subscription";
import { SERVICE_PAGE_IDS } from "@/lib/sites/service-pages";
import { onSubscriptionSaved } from "@/lib/referrals/store";
import { indianMobileDigits } from "@/lib/supabase/phone";
import { isFreePublish } from "@/lib/sites/config";

// CANCELED only means auto-renew is off; the shop keeps its site until expiry.
const ACCESS_STATES = new Set([
  "SUBSCRIPTION_STATE_ACTIVE",
  "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
  "SUBSCRIPTION_STATE_CANCELED",
]);
const FINAL_STATES = new Set([
  "SUBSCRIPTION_STATE_EXPIRED",
  "SUBSCRIPTION_STATE_PENDING_PURCHASE_CANCELED",
]);

export class SubscriptionError extends Error {
  /** `extra`: fields sent to the app alongside the code. */
  constructor(code, extra = {}) {
    super(code);
    this.code = code;
    this.extra = extra;
  }
}

/**
 * The purchase belongs to `ownerId`. Only the store account that paid holds the
 * token, so it may see the last 4 digits of the MoneyKit number it's on
 * ("deleted" when that account no longer exists).
 */
async function otherAccount(admin, ownerId) {
  let account = "";
  try {
    const { data, error } = await admin.auth.admin.getUserById(String(ownerId));
    if (data?.user) account = userMobile(data.user).slice(-4);
    else if (error?.status === 404) account = "deleted";
  } catch {
    // The code alone still tells the app what happened.
  }
  return new SubscriptionError("otherAccount", account ? { account } : {});
}

/** Play subscription product ids that unlock publishing. */
export function sitePlanIds() {
  const ids = String(process.env.SITES_PLAY_PRODUCT_IDS || "website")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean);
  return new Set(ids);
}

/**
 * Numbers that publish without paying. Not the store review login: reviewers
 * must see the plans and buy them (with sandbox / test accounts).
 */
function freePhones() {
  const list = String(process.env.SITES_FREE_PHONES || "").split(",");
  return new Set(
    list.map((value) => indianMobileDigits(value)).filter((digits) => digits.length === 10)
  );
}

function userMobile(user) {
  const fromPhone = indianMobileDigits(user?.phone || "");
  if (fromPhone.length === 10) return fromPhone;
  const match = /^(\d{10})@phone\.moneykit\.app$/i.exec(String(user?.email || ""));
  return match ? match[1] : "";
}

export function hasFreeAccess(user) {
  const mobile = userMobile(user);
  return Boolean(mobile) && freePhones().has(mobile);
}

/**
 * Whether the app offers Instagram connect to this shop. Until Meta approves
 * the app only its Instagram testers can connect, so it is limited to
 * INSTAGRAM_TESTER_PHONES (and owner numbers); INSTAGRAM_OPEN=true opens it to all.
 */
export function instagramAllowed(user) {
  if (String(process.env.INSTAGRAM_OPEN || "").trim() === "true") return true;
  const mobile = userMobile(user);
  if (!mobile) return false;
  const testers = String(process.env.INSTAGRAM_TESTER_PHONES || "")
    .split(",")
    .map((value) => indianMobileDigits(value));
  return testers.includes(mobile) || freePhones().has(mobile);
}

function isActiveRow(row, now = Date.now()) {
  if (!row || !ACCESS_STATES.has(row.state) || !row.expires_at) return false;
  return new Date(row.expires_at).getTime() > now;
}

function fromPlay(subscription) {
  const ids = sitePlanIds();
  const items = subscription.lineItems || [];
  const item = items.find((line) => ids.has(line.productId)) || items[0] || {};
  return {
    productId: String(item.productId || ""),
    basePlanId: item.offerDetails?.basePlanId || null,
    offerId: item.offerDetails?.offerId || null,
    startTime: subscription.startTime || null,
    expiresAt: item.expiryTime || null,
    autoRenewing: Boolean(item.autoRenewingPlan?.autoRenewEnabled),
    orderId: item.latestSuccessfulOrderId || subscription.latestOrderId || null,
    state: String(subscription.subscriptionState || ""),
    linkedPurchaseToken: subscription.linkedPurchaseToken || null,
    accountId: subscription.externalAccountIdentifiers?.obfuscatedExternalAccountId || "",
    acknowledged:
      subscription.acknowledgementState === "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED",
  };
}

/** `apple`: `{ environment }` for App Store rows; Play rows leave the columns at their defaults. */
function rowFrom(userId, purchaseToken, play, apple = null) {
  const row = {
    purchase_token: purchaseToken,
    user_id: userId,
    product_id: play.productId,
    base_plan_id: play.basePlanId,
    state: play.state,
    expires_at: play.expiresAt,
    auto_renewing: play.autoRenewing,
    order_id: play.orderId,
    linked_purchase_token: play.linkedPurchaseToken,
  };
  if (apple) {
    row.provider = "apple";
    row.store_environment = apple.environment || null;
  }
  return row;
}

/** Referral rewards must never block a purchase or renewal from being saved. */
async function trackReferral(admin, userId, purchaseToken, play) {
  try {
    await onSubscriptionSaved(admin, { userId, purchaseToken, play });
  } catch (error) {
    console.error("referral tracking failed", error);
  }
}

async function saveVerified(admin, userId, purchaseToken, play, apple = null) {
  if (!play.acknowledged && ACCESS_STATES.has(play.state)) {
    await acknowledgePlaySubscription(play.productId, purchaseToken).catch(() => {});
  }
  const row = rowFrom(userId, purchaseToken, play, apple);
  const { error } = await admin
    .from("site_subscriptions")
    .upsert(row, { onConflict: "purchase_token" });
  if (error) throw new SubscriptionError("save");
  await trackReferral(admin, userId, purchaseToken, play);
  return row;
}

/**
 * Check a purchase token with Google and store it for this shop. `move`: the
 * shop asked to move a subscription bought on another MoneyKit account here
 * (only the device's Google account holds the token), and that account loses it.
 */
export async function recordPlaySubscription(admin, { userId, purchaseToken, move = false }) {
  if (!playBillingConfig().configured) throw new SubscriptionError("notConfigured");

  const { data: existing } = await admin
    .from("site_subscriptions")
    .select("user_id")
    .eq("purchase_token", purchaseToken)
    .maybeSingle();
  if (!move && existing && existing.user_id !== userId) {
    throw await otherAccount(admin, existing.user_id);
  }

  let play;
  try {
    play = fromPlay(await getPlaySubscription(purchaseToken));
  } catch {
    throw new SubscriptionError("notVerified");
  }
  if (!sitePlanIds().has(play.productId)) throw new SubscriptionError("notSitePlan");
  if (!move && play.accountId && play.accountId !== userId) {
    throw await otherAccount(admin, play.accountId);
  }
  if (play.state === "SUBSCRIPTION_STATE_PENDING") throw new SubscriptionError("pending");

  return saveVerified(admin, userId, purchaseToken, play);
}

/**
 * Store a token we have never seen, found through a Play notification: a plan
 * switch (the replaced token is ours) or a purchase that finished after the app
 * closed (the app sends the shop's user id as the obfuscated account id).
 * Returns the saved row, or null when the token isn't ours to claim.
 */
export async function claimPlaySubscription(admin, purchaseToken) {
  if (!playBillingConfig().configured) return null;

  let play;
  try {
    play = fromPlay(await getPlaySubscription(purchaseToken));
  } catch {
    return null;
  }
  if (!sitePlanIds().has(play.productId)) return null;
  if (play.state === "SUBSCRIPTION_STATE_PENDING") return null;

  let userId = "";
  if (play.linkedPurchaseToken) {
    const { data: replaced } = await admin
      .from("site_subscriptions")
      .select("user_id")
      .eq("purchase_token", play.linkedPurchaseToken)
      .maybeSingle();
    userId = replaced?.user_id || "";
  }
  if (userId && play.accountId && play.accountId !== userId) return null;
  userId = userId || play.accountId;
  if (!userId) return null;

  try {
    return await saveVerified(admin, userId, purchaseToken, play);
  } catch {
    return null;
  }
}

/** Re-read a stored token from Google (renewals, cancellations, refunds). */
export async function refreshPlaySubscription(admin, row) {
  if (!row?.purchase_token || !playBillingConfig().configured) return row;
  try {
    const play = fromPlay(await getPlaySubscription(row.purchase_token));
    const next = rowFrom(row.user_id, row.purchase_token, play);
    await admin
      .from("site_subscriptions")
      .update(next)
      .eq("purchase_token", row.purchase_token);
    await trackReferral(admin, row.user_id, row.purchase_token, play);
    return next;
  } catch {
    return row;
  }
}

function sameAccount(a, b) {
  return String(a || "").toLowerCase() === String(b || "").toLowerCase();
}

/**
 * Check a signed App Store transaction from the iPhone app, read the
 * subscription's latest state from Apple and store it for this shop.
 * `move` as for Play: only the device's Apple ID holds a signed transaction.
 */
export async function recordAppleSubscription(admin, { userId, signedTransaction, move = false }) {
  if (!appStoreConfig().configured) throw new SubscriptionError("notConfigured");

  let signed;
  try {
    signed = await verifyAppleTransaction(signedTransaction);
  } catch {
    throw new SubscriptionError("notVerified");
  }
  if (!appleSitePlan(signed.productId)) throw new SubscriptionError("notSitePlan");
  if (!move && signed.appAccountToken && !sameAccount(signed.appAccountToken, userId)) {
    throw await otherAccount(admin, signed.appAccountToken.toLowerCase());
  }

  const purchaseToken = appleToken(signed.originalTransactionId);
  const { data: existing } = await admin
    .from("site_subscriptions")
    .select("user_id")
    .eq("purchase_token", purchaseToken)
    .maybeSingle();
  if (!move && existing && existing.user_id !== userId) {
    throw await otherAccount(admin, existing.user_id);
  }

  let play;
  try {
    play = fromAppleSubscription(
      await getAppleSubscription(signed.originalTransactionId, signed.environment)
    );
  } catch {
    throw new SubscriptionError("notVerified");
  }
  if (!move && play.accountId && !sameAccount(play.accountId, userId)) {
    throw await otherAccount(admin, play.accountId.toLowerCase());
  }
  return saveVerified(admin, userId, purchaseToken, play, { environment: signed.environment });
}

/**
 * Store an App Store subscription we have never seen, found through a server
 * notification (the app sends the shop's user id as the appAccountToken).
 * Returns the saved row, or null when it isn't ours to claim.
 */
export async function claimAppleSubscription(admin, { originalTransactionId, environment }) {
  if (!appStoreConfig().configured || !originalTransactionId) return null;
  let play;
  try {
    play = fromAppleSubscription(await getAppleSubscription(originalTransactionId, environment));
  } catch {
    return null;
  }
  if (!appleSitePlan(play.productId) || !play.accountId) return null;
  try {
    return await saveVerified(admin, play.accountId, appleToken(originalTransactionId), play, {
      environment,
    });
  } catch {
    return null;
  }
}

async function refreshAppleSubscription(admin, row) {
  if (!appStoreConfig().configured) return row;
  try {
    const apple = await getAppleSubscription(
      appleOriginalId(row.purchase_token),
      row.store_environment
    );
    const play = fromAppleSubscription(apple);
    const next = rowFrom(row.user_id, row.purchase_token, play, {
      environment: apple.environment,
    });
    await admin
      .from("site_subscriptions")
      .update(next)
      .eq("purchase_token", row.purchase_token);
    await trackReferral(admin, row.user_id, row.purchase_token, play);
    return next;
  } catch {
    return row;
  }
}

/** Re-read a stored row from whichever store sold it. */
export async function refreshSubscription(admin, row) {
  if (row?.provider === "apple") return refreshAppleSubscription(admin, row);
  if (row?.provider === "razorpay") return refreshRazorpaySubscriptionRow(admin, row);
  return refreshPlaySubscription(admin, row);
}

export async function activeSubscription(admin, userId) {
  const { data } = await admin
    .from("site_subscriptions")
    .select("*")
    .eq("user_id", userId)
    .order("expires_at", { ascending: false, nullsFirst: false })
    .limit(5);
  // A plan switch leaves the old token's row looking active until Google expires it.
  const replaced = new Set((data || []).map((row) => row.linked_purchase_token).filter(Boolean));
  const rows = (data || []).filter((row) => !replaced.has(row.purchase_token));
  const active = rows.find((row) => isActiveRow(row));
  if (active) return active;

  // Renewals may not have reached us yet; ask the store before treating the shop as lapsed.
  const latest = rows[0];
  if (!latest || FINAL_STATES.has(latest.state)) return null;
  const fresh = await refreshSubscription(admin, latest);
  return isActiveRow(fresh) ? fresh : null;
}

function planStore(provider) {
  if (provider === "apple") return "apple";
  if (provider === "razorpay") return "razorpay";
  return "play";
}

function planSummary(row) {
  const summary = {
    store: planStore(row.provider),
    productId: row.product_id,
    basePlanId: row.base_plan_id,
    tier: planTier(row.base_plan_id || row.product_id),
    pages: planPages(row.base_plan_id || row.product_id),
    expiresAt: row.expires_at,
    autoRenewing: Boolean(row.auto_renewing),
    state: row.state,
  };
  if (row.provider === "razorpay") {
    summary.purchaseToken = row.purchase_token;
    summary.subscriptionId = row.order_id || "";
  }
  return summary;
}

/**
 * Whether this signed-in shop may publish, and why:
 * `free` (launch test mode), `owner` (allowlisted number), `play` (a paid
 * plan from Play/Apple/Razorpay; `store` says which) or `grant` (a free month,
 * e.g. from the bill challenge). `tier` is "basic", "standard" or "premium";
 * allowlisted numbers get Standard with all service pages. `pages`: service
 * pages the site may show. `instagram`: whether the app offers Instagram
 * connect (see `instagramAllowed`).
 */
export async function siteAccess(admin, user) {
  return { ...(await planAccess(admin, user)), instagram: instagramAllowed(user) };
}

async function planAccess(admin, user) {
  if (isFreePublish()) return { active: true, source: "free", tier: "basic", pages: 0 };
  if (hasFreeAccess(user)) {
    return { active: true, source: "owner", tier: "standard", pages: SERVICE_PAGE_IDS.length };
  }
  const [row, grant] = await Promise.all([
    activeSubscription(admin, user.id),
    activeGrant(admin, user.id),
  ]);
  if (row) {
    const summary = planSummary(row);
    return {
      active: true,
      source: summary.store === "razorpay" ? "razorpay" : "play",
      ...summary,
    };
  }
  if (grant) {
    return {
      active: true,
      source: "grant",
      tier: "basic",
      pages: 0,
      expiresAt: grant.endsAt,
      autoRenewing: false,
    };
  }
  return { active: false, source: "", tier: "", pages: 0 };
}

/**
 * Same check for a live site visit, where we only know the owner's id:
 * `{ tier, pages }`, with tier "" when the site shouldn't be shown.
 */
export async function ownerSitePlan(admin, userId) {
  const [row, grant] = await Promise.all([
    activeSubscription(admin, userId),
    activeGrant(admin, userId),
  ]);
  if (row) {
    const planId = row.base_plan_id || row.product_id;
    return { tier: planTier(planId), pages: planPages(planId) };
  }
  if (freePhones().size) {
    const { data } = await admin.auth.admin.getUserById(userId);
    if (hasFreeAccess(data?.user)) return { tier: "standard", pages: SERVICE_PAGE_IDS.length };
  }
  if (grant || isFreePublish()) return { tier: "basic", pages: 0 };
  return { tier: "", pages: 0 };
}

export async function ownerSiteTier(admin, userId) {
  return (await ownerSitePlan(admin, userId)).tier;
}
