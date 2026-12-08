import { corsJson, corsPreflight } from "@/lib/api-cors";
import { loadCardForUser } from "@/lib/cards-shop";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { getUserFromRequest } from "@/lib/supabase/user-from-request";

export const runtime = "nodejs";

export async function OPTIONS(request) {
  return corsPreflight(request);
}

export async function POST(request) {
  const admin = getSupabaseAdmin();
  if (!admin) {
    return corsJson(request, { error: "Cards are not available yet." }, { status: 503 });
  }

  const body = await request.json().catch(() => ({}));
  const user = await getUserFromRequest(request, body.accessToken);
  if (!user) {
    return corsJson(request, { error: "signIn" }, { status: 401 });
  }

  const result = await loadCardForUser(admin, user.id);
  if (!result.ok) {
    return corsJson(request, { error: result.error }, { status: 500 });
  }

  if (!result.value) {
    return corsJson(request, { card: null });
  }

  const { raw: _raw, ...card } = result.value;
  return corsJson(request, { card });
}
