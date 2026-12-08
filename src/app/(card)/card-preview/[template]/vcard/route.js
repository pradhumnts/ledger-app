import { NextResponse } from "next/server";
import { demoCardForTemplate } from "@/lib/card-demos";
import { cardVcard, vcardFilename } from "@/lib/cards";
import { APP_SITE_URL } from "@/lib/branding";

export const runtime = "nodejs";

/** Demo vCard for template previews (no DB card). */
export async function GET(_request, { params }) {
  const { template } = await params;
  const card = demoCardForTemplate(template);
  if (!card) return new NextResponse("Not found", { status: 404 });

  const body = cardVcard(card, {
    cardUrl: `${APP_SITE_URL}/card-preview/${template}`,
  });
  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${vcardFilename(card)}"`,
      "Cache-Control": "no-store",
    },
  });
}
