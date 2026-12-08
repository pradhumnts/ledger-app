import { randomInt } from "node:crypto";
import { CARD_SLUG, CARD_TEMPLATES, FREE_CARD_THEME, normalizeCard } from "@/lib/cards";
import { cardUrl } from "@/lib/cards-server";

const SLUG_ALPHABET = "abcdefghijkmnpqrstuvwxyz23456789";
const COLUMNS = "slug, user_id, card, view_count, save_count, last_viewed_at, created_at, updated_at";

function str(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function phoneOk(value) {
  return !value || value.replace(/\D/g, "").length >= 8;
}

function looksLikeUrl(value) {
  return /^(https?:\/\/)?[^\s/]+\.[^\s]{2,}$/i.test(value);
}

/** Shop JSON → stored card object. Name is required. */
export function parseShopCardInput(input = {}, previous = null) {
  const prev = previous && typeof previous === "object" ? previous : {};
  const card = {
    name: str(input.name ?? prev.name, 80),
    title: str(input.title ?? prev.title, 80),
    company: str(input.company ?? prev.company, 80),
    category: str(input.category ?? prev.category, 80),
    headline: str(input.headline ?? prev.headline, 140),
    bio: str(input.bio ?? prev.bio, 600),
    photo: str(input.photo ?? prev.photo, 500),
    cover: str(input.cover ?? prev.cover, 500),
    logo: str(input.logo ?? prev.logo, 500),
    monogram: str(input.monogram ?? prev.monogram, 4),
    phone: str(input.phone ?? prev.phone, 32),
    whatsapp:
      input.whatsapp === false
        ? false
        : str(
            input.whatsapp ?? (prev.whatsapp === false ? "" : prev.whatsapp),
            32
          ),
    email: str(input.email ?? prev.email, 160),
    website: str(input.website ?? prev.website, 300),
    address: str(input.address ?? prev.address, 200),
    mapUrl: str(input.mapUrl ?? prev.mapUrl, 300),
    googleReview: str(input.googleReview ?? prev.googleReview, 300),
    status: str(input.status ?? prev.status, 60),
    holiday: str(input.holiday ?? prev.holiday, 160),
    ctaLabel: str(input.ctaLabel ?? prev.ctaLabel, 60),
    ctaUrl: str(input.ctaUrl ?? prev.ctaUrl, 300),
    socials:
      input.socials && typeof input.socials === "object"
        ? input.socials
        : prev.socials && typeof prev.socials === "object"
          ? prev.socials
          : {},
    links: Array.isArray(input.links)
      ? input.links
      : Array.isArray(prev.links)
        ? prev.links
        : [],
    // Apply any known template id. Shop free path defaults to moneykit; paid
    // templates can be set explicitly while previews are being built.
    theme: CARD_TEMPLATES[input.theme]
      ? input.theme
      : CARD_TEMPLATES[prev.theme]
        ? prev.theme
        : FREE_CARD_THEME,
  };

  if (input.photoRemove) card.photo = "";
  if (input.coverRemove) card.cover = "";
  if (input.logoRemove) card.logo = "";

  if (!card.name) return { ok: false, error: "Add your name.", field: "name" };
  if (!phoneOk(card.phone)) return { ok: false, error: "That phone number looks too short.", field: "phone" };
  if (card.whatsapp && card.whatsapp !== false && !phoneOk(card.whatsapp)) {
    return { ok: false, error: "That WhatsApp number looks too short.", field: "whatsapp" };
  }
  if (card.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(card.email)) {
    return { ok: false, error: "That email doesn’t look right.", field: "email" };
  }
  if (card.website && !looksLikeUrl(card.website)) {
    return { ok: false, error: "Enter a website like moneykitapp.com.", field: "website" };
  }
  if (card.mapUrl && !looksLikeUrl(card.mapUrl)) {
    return { ok: false, error: "Paste the full Google Maps link.", field: "mapUrl" };
  }
  if (card.photo && !looksLikeUrl(card.photo) && !/^https?:\/\//i.test(card.photo)) {
    return { ok: false, error: "Photo URL looks invalid.", field: "photo" };
  }

  return { ok: true, card };
}

export function newCardSlug() {
  return Array.from({ length: 12 }, () => SLUG_ALPHABET[randomInt(SLUG_ALPHABET.length)]).join("");
}

function isMissingTable(error) {
  return error?.code === "42P01" || error?.code === "PGRST205" || /business_cards/.test(error?.message || "");
}

/** Newest card for this shop, or null. */
export async function loadCardForUser(admin, userId) {
  const { data, error } = await admin
    .from("business_cards")
    .select(COLUMNS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    if (isMissingTable(error)) return { ok: false, error: "Cards are not available yet." };
    return { ok: false, error: error.message };
  }
  if (!data) return { ok: true, value: null };

  return {
    ok: true,
    value: {
      slug: data.slug,
      url: cardUrl(data.slug),
      card: normalizeCard(data.card),
      raw: data.card,
      viewCount: data.view_count || 0,
      saveCount: data.save_count || 0,
      updatedAt: data.updated_at,
    },
  };
}

export async function createShopCard(admin, userId, card) {
  for (let attempt = 0; attempt < 4; attempt += 1) {
    const slug = newCardSlug();
    if (!CARD_SLUG.test(slug)) continue;
    const { error } = await admin.from("business_cards").insert({
      slug,
      user_id: userId,
      card,
    });
    if (!error) {
      return {
        ok: true,
        value: {
          slug,
          url: cardUrl(slug),
          card: normalizeCard(card),
          viewCount: 0,
          saveCount: 0,
        },
      };
    }
    if (isMissingTable(error)) return { ok: false, error: "Cards are not available yet." };
    if (error.code === "23505") continue;
    return { ok: false, error: error.message };
  }
  return { ok: false, error: "Couldn’t create a link. Try again." };
}

export async function updateShopCard(admin, slug, userId, card) {
  if (!CARD_SLUG.test(slug || "")) return { ok: false, error: "Invalid card." };
  const { data, error } = await admin
    .from("business_cards")
    .update({ card })
    .eq("slug", slug)
    .eq("user_id", userId)
    .select(COLUMNS)
    .maybeSingle();

  if (error) {
    if (isMissingTable(error)) return { ok: false, error: "Cards are not available yet." };
    return { ok: false, error: error.message };
  }
  if (!data) return { ok: false, error: "That card doesn’t exist." };

  return {
    ok: true,
    value: {
      slug: data.slug,
      url: cardUrl(data.slug),
      card: normalizeCard(data.card),
      viewCount: data.view_count || 0,
      saveCount: data.save_count || 0,
      updatedAt: data.updated_at,
    },
  };
}
