import {
  cancelRazorpaySubscription,
  createRazorpayCustomer,
  createRazorpaySubscription,
  fetchRazorpaySubscription,
  razorpayConfig,
} from "@/lib/razorpay";
import { indianMobileDigits } from "@/lib/supabase/phone";
import {
  basePlanIdForTier,
  razorpayPlanIdForTier,
  razorpaySubscriptionId,
  razorpaySubscriptionToken,
  webPlanFromRazorpayPlanId,
  webSitePlan,
  WEB_SITE_PLANS,
} from "@/lib/sites/web-plans";

/**
 * Map a Razorpay subscription entity into the Play-shaped fields we store on
 * site_subscriptions so isActiveRow() keeps working.
 */
export function fromRazorpaySubscription(subscription, { basePlanId: forcedBase } = {}) {
  const status = String(subscription?.status || "").toLowerCase();
  const notes = subscription?.notes || {};
  const fromPlan =
    webPlanFromRazorpayPlanId(subscription?.plan_id) ||
    (forcedBase && webSitePlan(forcedBase)
      ? { basePlanId: forcedBase, ...WEB_SITE_PLANS[forcedBase] }
      : null) ||
    (notes.base_plan_id && webSitePlan(notes.base_plan_id)
      ? { basePlanId: notes.base_plan_id, ...WEB_SITE_PLANS[notes.base_plan_id] }
      : null);

  const basePlanId = fromPlan?.basePlanId || "";
  const currentEnd = Number(subscription?.current_end || 0);
  const endedAt = Number(subscription?.ended_at || 0);
  const expiresUnix = currentEnd || endedAt || 0;
  const expiresAt = expiresUnix
    ? new Date(expiresUnix * 1000).toISOString()
    : null;

  let state = "SUBSCRIPTION_STATE_PENDING";
  if (status === "active" || status === "authenticated") {
    state = "SUBSCRIPTION_STATE_ACTIVE";
  } else if (status === "halted" || status === "pending") {
    state = "SUBSCRIPTION_STATE_IN_GRACE_PERIOD";
  } else if (status === "cancelled") {
    state = "SUBSCRIPTION_STATE_CANCELED";
  } else if (status === "completed" || status === "expired") {
    state = "SUBSCRIPTION_STATE_EXPIRED";
  }

  // Cancelled but still inside the paid year: keep access until current_end.
  if (state === "SUBSCRIPTION_STATE_CANCELED" && expiresUnix * 1000 > Date.now()) {
    // already CANCELED — isActiveRow allows it until expires_at
  }

  const autoRenewing = !["cancelled", "completed", "expired"].includes(status);

  return {
    productId: "website_web",
    basePlanId,
    state,
    expiresAt,
    autoRenewing,
    orderId: String(subscription?.id || ""),
    linkedPurchaseToken: null,
    accountId: String(notes.user_id || ""),
    acknowledged: true,
    provider: "razorpay",
  };
}

export function razorpayRow(userId, subscriptionId, play) {
  return {
    purchase_token: razorpaySubscriptionToken(subscriptionId),
    user_id: userId,
    product_id: play.productId,
    base_plan_id: play.basePlanId,
    state: play.state,
    expires_at: play.expiresAt,
    auto_renewing: play.autoRenewing,
    order_id: play.orderId,
    linked_purchase_token: play.linkedPurchaseToken,
    provider: "razorpay",
    store_environment: null,
  };
}

/**
 * Create a Razorpay subscription for Checkout. Returns the ids the browser
 * needs; the webhook (or a later refresh) writes site_subscriptions.
 */
export async function startWebSiteSubscription(admin, { user, tier, name }) {
  if (!razorpayConfig().configured) {
    const error = new Error("notConfigured");
    error.code = "notConfigured";
    throw error;
  }
  const basePlanId = basePlanIdForTier(tier);
  const plan = webSitePlan(basePlanId);
  const razorpayPlanId = razorpayPlanIdForTier(tier);
  if (!plan || !razorpayPlanId) {
    const error = new Error("notSitePlan");
    error.code = "notSitePlan";
    throw error;
  }

  const contact = indianMobileDigits(user.phone || "");
  const customer = await createRazorpayCustomer({
    name: name || undefined,
    contact: contact.length === 10 ? contact : undefined,
    notes: { user_id: user.id },
  });

  const subscription = await createRazorpaySubscription({
    planId: razorpayPlanId,
    customerId: customer.id,
    notes: {
      user_id: user.id,
      tier,
      base_plan_id: basePlanId,
    },
  });

  // Pending row so a webhook that arrives before verify still has the owner.
  const play = fromRazorpaySubscription(subscription, { basePlanId });
  await admin.from("site_subscriptions").upsert(razorpayRow(user.id, subscription.id, play), {
    onConflict: "purchase_token",
  });

  return {
    subscriptionId: subscription.id,
    keyId: razorpayConfig().keyId,
    tier,
    basePlanId,
    name: plan.name,
    amountRupees: plan.amountRupees,
    customerId: customer.id,
  };
}

/** Pull latest state from Razorpay and upsert the row. */
export async function syncRazorpaySubscription(admin, {
  subscriptionId,
  userId: forcedUserId,
  subscription: known,
} = {}) {
  const id = String(subscriptionId || "").trim();
  if (!id) return null;

  const subscription = known || (await fetchRazorpaySubscription(id));
  const play = fromRazorpaySubscription(subscription);
  if (!play.basePlanId) return null;

  const token = razorpaySubscriptionToken(id);
  const { data: existing } = await admin
    .from("site_subscriptions")
    .select("user_id")
    .eq("purchase_token", token)
    .maybeSingle();

  const userId =
    forcedUserId ||
    existing?.user_id ||
    play.accountId ||
    String(subscription?.notes?.user_id || "");
  if (!userId) return null;

  const row = razorpayRow(userId, id, play);
  const { error } = await admin.from("site_subscriptions").upsert(row, {
    onConflict: "purchase_token",
  });
  if (error) throw error;
  return row;
}

export async function refreshRazorpaySubscriptionRow(admin, row) {
  const id = razorpaySubscriptionId(row?.purchase_token);
  if (!id || !razorpayConfig().configured) return row;
  try {
    return (await syncRazorpaySubscription(admin, { subscriptionId: id, userId: row.user_id })) || row;
  } catch {
    return row;
  }
}

export async function cancelWebSiteSubscription(admin, { userId, purchaseToken }) {
  const id = razorpaySubscriptionId(purchaseToken);
  if (!id) {
    const error = new Error("notFound");
    error.code = "notFound";
    throw error;
  }
  const { data: row } = await admin
    .from("site_subscriptions")
    .select("*")
    .eq("purchase_token", purchaseToken)
    .eq("user_id", userId)
    .eq("provider", "razorpay")
    .maybeSingle();
  if (!row) {
    const error = new Error("notFound");
    error.code = "notFound";
    throw error;
  }

  const subscription = await cancelRazorpaySubscription(id, { atCycleEnd: true });
  return syncRazorpaySubscription(admin, {
    subscriptionId: id,
    userId,
    subscription,
  });
}

/** Handle Razorpay subscription webhook payloads. */
export async function applyRazorpaySubscriptionEvent(admin, event) {
  const type = String(event?.event || "");
  let subscription = event?.payload?.subscription?.entity || null;
  let subscriptionId = subscription?.id || "";

  if (!subscriptionId && event?.payload?.payment?.entity) {
    subscriptionId = String(event.payload.payment.entity.subscription_id || "");
  }

  const isSubscriptionEvent =
    type.startsWith("subscription.") ||
    (Boolean(subscriptionId) && (type === "payment.captured" || type === "order.paid"));
  if (!isSubscriptionEvent) return null;

  if (!subscription && subscriptionId) {
    try {
      subscription = await fetchRazorpaySubscription(subscriptionId);
    } catch {
      return null;
    }
  }
  if (!subscription?.id) return null;
  return syncRazorpaySubscription(admin, {
    subscriptionId: subscription.id,
    subscription,
  });
}
