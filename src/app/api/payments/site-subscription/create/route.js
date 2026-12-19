import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getUserFromRequest } from "@/lib/supabase/user-from-request";
import { razorpayConfig } from "@/lib/razorpay";
import { startWebSiteSubscription } from "@/lib/sites/razorpay-subscription";
import { WEB_SITE_PLANS, basePlanIdForTier } from "@/lib/sites/web-plans";

export const runtime = "nodejs";

export async function POST(request) {
  const admin = getSupabaseAdmin();
  if (!admin || !razorpayConfig().configured) {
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
    return NextResponse.json({ error: "Sign in to buy a plan." }, { status: 401 });
  }

  const tier = String(body.tier || "").trim();
  if (!basePlanIdForTier(tier) || !WEB_SITE_PLANS[`${tier}-yearly`]) {
    return NextResponse.json({ error: "That plan is not for sale." }, { status: 400 });
  }

  try {
    const started = await startWebSiteSubscription(admin, {
      user,
      tier,
      name: body.name || "",
    });
    return NextResponse.json(started);
  } catch (error) {
    const code = error?.code || "";
    if (code === "notConfigured") {
      return NextResponse.json(
        { error: "Payments are not configured on the server." },
        { status: 503 }
      );
    }
    return NextResponse.json(
      { error: error.message || "Could not start the subscription." },
      { status: 400 }
    );
  }
}
