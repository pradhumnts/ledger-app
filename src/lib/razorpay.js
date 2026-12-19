import { createHmac } from "node:crypto";

export function razorpayConfig() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
  const keySecret = process.env.RAZORPAY_KEY_SECRET || "";
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || "";
  return {
    keyId,
    keySecret,
    webhookSecret,
    configured: Boolean(keyId && keySecret),
  };
}

function authHeader(keyId, keySecret) {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;
}

async function razorpayFetch(path, { method = "GET", body } = {}) {
  const { keyId, keySecret, configured } = razorpayConfig();
  if (!configured) {
    throw new Error("Razorpay is not configured.");
  }
  const response = await fetch(`https://api.razorpay.com/v1${path}`, {
    method,
    headers: {
      Authorization: authHeader(keyId, keySecret),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error?.description || "Razorpay request failed.");
  }
  return payload;
}

export async function createRazorpayOrder({ amountPaise, receipt, notes }) {
  return razorpayFetch("/orders", {
    method: "POST",
    body: {
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes,
    },
  }).then((body) => {
    if (!body.id) throw new Error("Could not start payment.");
    return body;
  });
}

/** Find or create a Razorpay customer for this MoneyKit user. */
export async function createRazorpayCustomer({ name, contact, email, notes }) {
  const failIfExists = "0";
  try {
    return await razorpayFetch("/customers", {
      method: "POST",
      body: {
        name: name || undefined,
        contact: contact || undefined,
        email: email || undefined,
        fail_existing: failIfExists,
        notes,
      },
    });
  } catch (error) {
    // Razorpay returns the existing customer when fail_existing is 0 for some
    // duplicates; if contact already exists, look it up.
    if (!contact) throw error;
    const listed = await razorpayFetch(
      `/customers?contact=${encodeURIComponent(contact)}&count=1`
    );
    const existing = listed?.items?.[0];
    if (existing?.id) return existing;
    throw error;
  }
}

/**
 * Start a yearly Razorpay subscription. Checkout collects the first charge;
 * total_count is years we allow before Razorpay ends the subscription (long).
 */
export async function createRazorpaySubscription({
  planId,
  customerId,
  totalCount = 40,
  notes,
}) {
  const body = await razorpayFetch("/subscriptions", {
    method: "POST",
    body: {
      plan_id: planId,
      customer_id: customerId || undefined,
      total_count: totalCount,
      customer_notify: 1,
      notes,
    },
  });
  if (!body.id) throw new Error("Could not start the subscription.");
  return body;
}

export async function fetchRazorpaySubscription(subscriptionId) {
  const id = String(subscriptionId || "").trim();
  if (!id) throw new Error("Missing subscription.");
  return razorpayFetch(`/subscriptions/${encodeURIComponent(id)}`);
}

/** Cancel at the end of the paid period (Razorpay default cancel_at_cycle_end). */
export async function cancelRazorpaySubscription(subscriptionId, { atCycleEnd = true } = {}) {
  const id = String(subscriptionId || "").trim();
  if (!id) throw new Error("Missing subscription.");
  return razorpayFetch(`/subscriptions/${encodeURIComponent(id)}/cancel`, {
    method: "POST",
    body: { cancel_at_cycle_end: atCycleEnd ? 1 : 0 },
  });
}

export function isValidPaymentSignature({ orderId, paymentId, signature }) {
  const { keySecret } = razorpayConfig();
  if (!keySecret || !orderId || !paymentId || !signature) return false;
  const expected = createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");
  return expected === signature;
}

export function isValidWebhookSignature(rawBody, signature) {
  const { webhookSecret } = razorpayConfig();
  if (!webhookSecret || !rawBody || !signature) return false;
  const expected = createHmac("sha256", webhookSecret)
    .update(rawBody)
    .digest("hex");
  return expected === signature;
}
