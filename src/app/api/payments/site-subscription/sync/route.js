import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getUserFromRequest } from "@/lib/supabase/user-from-request";
import { syncRazorpaySubscription } from "@/lib/sites/razorpay-subscription";
import { siteAccess } from "@/lib/sites/subscription";

export const runtime = "nodejs";

/**
 * After Checkout finishes, the browser asks us to pull the subscription from
 * Razorpay in case the webhook is slow. Idempotent with the webhook.
 */
export async function POST(request) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json(
      { error: "Payments are not configured on the server." },
      { status: 503 }
    );
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const user = await getUserFromRequest(request, body.accessToken);
  if (!user) {
    return NextResponse.json({ error: "Sign in to confirm your plan." }, { status: 401 });
  }

  const subscriptionId = String(body.subscriptionId || "").trim();
  if (!subscriptionId) {
    return NextResponse.json({ error: "Missing subscription." }, { status: 400 });
  }

  try {
    await syncRazorpaySubscription(admin, {
      subscriptionId,
      userId: user.id,
    });
    const access = await siteAccess(admin, user);
    return NextResponse.json({ ok: true, access });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Could not confirm that payment." },
      { status: 400 }
    );
  }
}
