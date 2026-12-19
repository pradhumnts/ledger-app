import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getUserFromRequest } from "@/lib/supabase/user-from-request";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function cleanToken(value) {
  const token = String(value || "").trim();
  if (token.length < 16 || token.length > 512) return "";
  // Expo push tokens look like ExponentPushToken[…] or plain FCM-ish strings.
  if (!/^[A-Za-z0-9_\-:[\]\.]+$/.test(token)) return "";
  return token;
}

function cleanPlatform(value) {
  const platform = String(value || "").trim().toLowerCase();
  if (platform === "ios" || platform === "android") return platform;
  return "";
}

/** Register / refresh an Expo push token for the signed-in shop. */
export async function POST(request) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const user = await getUserFromRequest(request, body.accessToken);
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const token = cleanToken(body.token);
  if (!token) {
    return NextResponse.json({ error: "Invalid token." }, { status: 400 });
  }
  const platform = cleanPlatform(body.platform);

  const { error } = await admin.from("device_push_tokens").upsert(
    {
      user_id: user.id,
      token,
      platform,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "token" }
  );
  if (error) {
    return NextResponse.json({ error: "Could not save token." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

/** Remove this device token (e.g. sign-out). */
export async function DELETE(request) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  let body = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  const user = await getUserFromRequest(request, body.accessToken);
  if (!user) {
    return NextResponse.json({ error: "Sign in first." }, { status: 401 });
  }

  const token = cleanToken(body.token);
  if (!token) {
    return NextResponse.json({ ok: true });
  }

  const { error } = await admin
    .from("device_push_tokens")
    .delete()
    .eq("user_id", user.id)
    .eq("token", token);
  if (error) {
    return NextResponse.json({ error: "Could not remove token." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
