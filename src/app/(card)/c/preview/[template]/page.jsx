import Link from "next/link";
import { notFound } from "next/navigation";
import { BusinessCard } from "@/components/cards/business-card";
import { demoCardForTemplate, listDemoTemplates } from "@/lib/card-demos";
import { CARD_TEMPLATES, cardThemeColor } from "@/lib/card-templates";
import { APP_SITE_URL } from "@/lib/branding";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return listDemoTemplates().map((template) => ({ template }));
}

export async function generateMetadata({ params }) {
  const { template } = await params;
  const meta = CARD_TEMPLATES[template];
  if (!meta) return { title: "Template not found", robots: { index: false } };
  return {
    title: `${meta.label} · Card preview`,
    description: `${meta.category} template preview`,
    robots: { index: false, follow: false },
  };
}

export async function generateViewport({ params }) {
  const { template } = await params;
  return { themeColor: cardThemeColor(template) };
}

export default async function CardTemplatePreviewPage({ params }) {
  const { template } = await params;
  const card = demoCardForTemplate(template);
  if (!card) notFound();

  const meta = CARD_TEMPLATES[template];
  const previewUrl = `${APP_SITE_URL}/c/preview/${template}`;

  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-black/5 bg-white/90 px-4 py-2.5 backdrop-blur-md">
        <Link href="/c/preview" className="text-[13px] font-semibold text-[#062D1A]">
          ← All templates
        </Link>
        <p className="min-w-0 truncate text-[12px] font-medium text-[#5b5f57]">
          {meta?.category} · {meta?.label}
          {meta?.free ? " · free" : " · paid"}
        </p>
      </div>
      <BusinessCard card={card} url={previewUrl} vcardHref={`/c/${template === 'moneykit' ? 'preview' : 'preview'}/${template}/vcard`} />
    </>
  );
}
