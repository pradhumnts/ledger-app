import { getSupabaseBrowserClient } from "@/lib/supabase/client";

let checkoutPromise = null;

function loadCheckout() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Checkout only runs in the browser."));
  }
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  if (checkoutPromise) return checkoutPromise;

  checkoutPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector("script[data-razorpay-checkout]");
    if (existing) {
      existing.addEventListener("load", () => resolve(window.Razorpay));
      existing.addEventListener("error", () => reject(new Error("Could not load payment.")));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpayCheckout = "true";
    script.onload = () => resolve(window.Razorpay);
    script.onerror = () => reject(new Error("Could not load payment."));
    document.body.appendChild(script);
  });
  return checkoutPromise;
}

async function getAccessToken() {
  const supabase = getSupabaseBrowserClient();
  if (!supabase) throw new Error("buyNeedLogin");

  const readToken = async () => {
    const { data } = await supabase.auth.getSession();
    return data.session?.access_token || "";
  };

  let token = await readToken();
  if (token) return token;

  const { data } = await supabase.auth.refreshSession();
  token = data.session?.access_token || (await readToken());
  if (!token) throw new Error("buyNeedLogin");
  return token;
}

function authHeaders(token) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    "X-MoneyKit-Access-Token": token,
  };
}

/** Start a yearly Razorpay subscription and open Checkout. */
export async function buySitePlan({ tier, name, contact }) {
  const accessToken = await getAccessToken();
  const headers = authHeaders(accessToken);

  const createResponse = await fetch("/api/payments/site-subscription/create", {
    method: "POST",
    headers,
    body: JSON.stringify({ tier, name, accessToken }),
  });
  const order = await createResponse.json().catch(() => ({}));
  if (createResponse.status === 401) throw new Error("buyNeedLogin");
  if (!createResponse.ok) throw new Error(order.error || "buyFailed");

  const Razorpay = await loadCheckout();
  return new Promise((resolve, reject) => {
    const checkout = new Razorpay({
      key: order.keyId,
      name: "MoneyKit",
      description: `${order.name} — yearly`,
      subscription_id: order.subscriptionId,
      prefill: {
        name: name || "",
        contact: String(contact || "").replace(/\D/g, "").slice(-10),
      },
      theme: { color: "#0b301f" },
      handler: async () => {
        try {
          const syncResponse = await fetch("/api/payments/site-subscription/sync", {
            method: "POST",
            headers,
            body: JSON.stringify({
              subscriptionId: order.subscriptionId,
              accessToken,
            }),
          });
          const payload = await syncResponse.json().catch(() => ({}));
          if (syncResponse.status === 401) throw new Error("buyNeedLogin");
          if (!syncResponse.ok) throw new Error(payload.error || "buyFailed");
          resolve({ ok: true, access: payload.access, subscriptionId: order.subscriptionId });
        } catch (error) {
          reject(error);
        }
      },
      modal: {
        ondismiss: () => reject(new Error("cancelled")),
      },
    });
    checkout.on("payment.failed", (failed) => {
      reject(new Error(failed?.error?.description || "buyFailed"));
    });
    checkout.open();
  });
}

export async function cancelSitePlan({ subscriptionId, purchaseToken }) {
  const accessToken = await getAccessToken();
  const response = await fetch("/api/payments/site-subscription/cancel", {
    method: "POST",
    headers: authHeaders(accessToken),
    body: JSON.stringify({ subscriptionId, purchaseToken, accessToken }),
  });
  const payload = await response.json().catch(() => ({}));
  if (response.status === 401) throw new Error("buyNeedLogin");
  if (!response.ok) throw new Error(payload.error || "Could not cancel that plan.");
  return payload;
}

export async function fetchSiteAccess() {
  const accessToken = await getAccessToken();
  const response = await fetch("/api/sites/subscription", {
    method: "POST",
    headers: authHeaders(accessToken),
    body: JSON.stringify({ accessToken }),
  });
  const payload = await response.json().catch(() => ({}));
  if (response.status === 401) throw new Error("buyNeedLogin");
  if (!response.ok) throw new Error(payload.error || "Could not load your plan.");
  return payload.access || null;
}
