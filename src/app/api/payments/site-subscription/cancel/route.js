import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getUserFromRequest } from "@/lib/supabase/user-from-request";
import { cancelWebSiteSubscription } from "@/lib/sites/razorpay-subscription";
import { siteAccess } from "@/lib/sites/subscription";
import { razorpaySubscriptionToken } from "@/lib/sites/web-plans";

export const runtime = "nodejs";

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
    return NextResponse.json({ error: "Sign in to manage your plan." }, { status: 401 });
  }

  const subscriptionId = String(body.subscriptionId || "").trim();
  const purchaseToken =
    String(body.purchaseToken || "").trim() ||
    (subscriptionId ? razorpaySubscriptionToken(subscriptionId) : "");
  if (!purchaseToken) {
    return NextResponse.json({ error: "Missing subscription." }, { status: 400 });
  }

  try {
    await cancelWebSiteSubscription(admin, { userId: user.id, purchaseToken });
    const access = await siteAccess(admin, user);
    return NextResponse.json({ ok: true, access });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Could not cancel that plan." },
      { status: error?.code === "notFound" ? 404 : 400 }
    );
  }
}
