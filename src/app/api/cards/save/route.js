import { corsJson, corsPreflight } from "@/lib/api-cors";
import {
  createShopCard,
  loadCardForUser,
  parseShopCardInput,
  updateShopCard,
} from "@/lib/cards-shop";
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

  const existing = await loadCardForUser(admin, user.id);
  if (!existing.ok) {
    return corsJson(request, { error: existing.error }, { status: 500 });
  }

  const parsed = parseShopCardInput(body.card || body, existing.value?.raw || null);
  if (!parsed.ok) {
    return corsJson(
      request,
      { error: parsed.error, field: parsed.field },
      { status: 400 }
    );
  }

  const result = existing.value
    ? await updateShopCard(admin, existing.value.slug, user.id, parsed.card)
    : await createShopCard(admin, user.id, parsed.card);

  if (!result.ok) {
    return corsJson(request, { error: result.error }, { status: 500 });
  }

  return corsJson(request, { card: result.value, created: !existing.value });
}
