import { RevealOnScroll } from "@/components/sites/reveal";
import { BEAUTY_FAQS, BeautyParloursLanding } from "@/components/landing/beauty-parlours-page";
import { LandingTracker } from "@/components/landing/landing-tracker";
import { APP_NAME, APP_SITE_URL, PLAY_STORE_URL } from "@/lib/branding";
import { WEBSITE_PLANS } from "@/lib/landing-pricing";
import { jsonLdScript } from "@/lib/sites/seo";

const TITLE = `${APP_NAME} for Beauty Parlours — Website, Digital Business Card & Free Billing`;
const DESCRIPTION =
  "Made for Indian beauty parlours, salons & bridal makeup artists. Launch your own bridal website, share a luxury digital business card, send WhatsApp bills & collect 0%-fee UPI advances.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/beauty-parlours" },
  openGraph: {
    type: "website",
    url: "/beauty-parlours",
    siteName: APP_NAME,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/site-packs/beauty/hero.webp", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/site-packs/beauty/hero.webp"],
  },
};

const STRUCTURED_DATA = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${APP_NAME} for Beauty Parlours`,
    url: `${APP_SITE_URL}/beauty-parlours`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS",
    description: DESCRIPTION,
    installUrl: PLAY_STORE_URL,
    offers: [
      { "@type": "Offer", name: "MoneyKit app (free billing & business card)", price: "0", priceCurrency: "INR" },
      ...WEBSITE_PLANS.map((plan) => ({
        "@type": "Offer",
        name: `${plan.name} website plan (yearly)`,
        price: String(plan.yearly),
        priceCurrency: "INR",
      })),
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BEAUTY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  },
];

export default function BeautyParloursPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(STRUCTURED_DATA) }}
      />
      <BeautyParloursLanding />
      <RevealOnScroll />
      <LandingTracker />
    </>
  );
}
