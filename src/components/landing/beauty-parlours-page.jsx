import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgePercent,
  CalendarCheck2,
  Check,
  CheckCheck,
  ContactRound,
  Crown,
  Globe,
  IndianRupee,
  Languages,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { MoneyKitLogo } from "@/components/moneykit-logo";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { APP_NAME, SUPPORT_WHATSAPP } from "@/lib/branding";
import { FREE_FEATURES, WEBSITE_PLANS, formatRupees } from "@/lib/landing-pricing";
import { cn } from "@/lib/utils";
import { SiteFooter } from "./closing";
import { BeautyServicePagesShowcase } from "./beauty-service-pages-showcase";
import { FaqItem } from "./faq-item";
import { installHref, SectionHeading, StoreButtons } from "./primitives";

const WHATSAPP_URL = `https://wa.me/91${SUPPORT_WHATSAPP}?text=${encodeURIComponent(
  "Hi MoneyKit team,\n\nI run a beauty parlour and would love to know more about MoneyKit.",
)}`;

const NAV = [
  { href: "#website", label: "Website" },
  { href: "#cards", label: "Business cards" },
  { href: "#billing", label: "Bills & UPI" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const WEBSITE_DEMOS = [
  {
    name: "Aarohi Beauty Parlour",
    style: "Glow design · Bridal & Mehendi",
    tagline: "Bridal glow, beautifully yours.",
    image: "/site-packs/beauty/bridal.webp",
    href: "/site-preview?template=glow&pack=beauty&plan=standard",
    badge: "Most loved by parlours",
  },
  {
    name: "Aarohi Beauty Parlour",
    style: "Studio design · Lookbook Layout",
    tagline: "Editorial gallery for bridal & party looks.",
    image: "/site-packs/beauty/about.webp",
    href: "/site-preview?template=studio&pack=beauty&plan=standard",
    badge: "Clean lookbook",
  },
];

const BEAUTY_CARDS = [
  {
    id: "bridal",
    name: "Royal bridal",
    category: "Bridal & mehndi",
    note: "Velvet maroon with gold arch frame",
  },
  {
    id: "salon",
    name: "Soft editorial",
    category: "Salon & beauty",
    note: "Warm blush with arched portrait",
  },
  {
    id: "glam",
    name: "Mirror glam",
    category: "Makeup & parlour",
    note: "Dark plum with champagne mirror",
  },
  {
    id: "blush",
    name: "Rose studio",
    category: "Nails & lashes",
    note: "Soft blush cream with berry accents",
  },
  {
    id: "spa",
    name: "Quiet calm",
    category: "Spa & wellness",
    note: "Sage mist with frosted sheet",
  },
  {
    id: "velvet",
    name: "Noir atelier",
    category: "Hair & skin studio",
    note: "Espresso & champagne editorial cover",
  },
];

export const BEAUTY_FAQS = [
  {
    q: "Can I track bridal advances and pending balances?",
    a: "Yes. Add the full package, mark the token advance paid, and MoneyKit tracks the balance due with 1-tap WhatsApp reminders.",
  },
  {
    q: "Do I need a designer to make my parlour website?",
    a: "No. Pick the Beauty Parlour pack in the app — it comes ready with photos and services. Just add your own photos, prices and WhatsApp number.",
  },
  {
    q: "Can I put my website or card in my Instagram bio?",
    a: "Yes. Both your website and digital business card are made for your Instagram bio and WhatsApp Business profile.",
  },
  {
    q: "Is the digital business card free?",
    a: "Yes, the classic card is free forever with 1-tap Save Contact, WhatsApp/Call/Maps and QR mode. Premium unlocks all 14 designer themes, including the 6 beauty themes.",
  },
  {
    q: "Do you charge any commission on UPI payments?",
    a: "Zero. Your links and counter QR posters use your own UPI ID, so every rupee goes straight to your bank.",
  },
  {
    q: "Can I update prices or add festival offers myself?",
    a: "Anytime from your phone. Change prices, add new bride photos, or post up to 3 offer banners that auto-hide when the offer ends.",
  },
];

function BeautyHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-forest-deep/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5" aria-label={`${APP_NAME} home`}>
            <MoneyKitLogo size={34} priority className="rounded-[0.7rem]" />
            <span className="text-[17px] font-semibold tracking-tight text-white">{APP_NAME}</span>
          </Link>
          <span className="hidden rounded-full border border-[#e9c8b4]/30 bg-[#e9c8b4]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#f3d8c7] sm:inline-flex">
            For Beauty Parlours
          </span>
        </div>

        <nav aria-label="Beauty parlours" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={installHref("web-beauty-nav")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center rounded-full bg-lime px-4 text-sm font-semibold text-forest transition-transform duration-200 hover:-translate-y-0.5"
        >
          Download free
        </a>
      </div>
    </header>
  );
}

function BeautyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-deep text-white">
      <div aria-hidden className="lp-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute top-[-18%] right-[-8%] -z-10 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(233,200,180,0.22),transparent_62%)] blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-[-22%] left-[-10%] -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(31,138,76,0.45),transparent_64%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
          <div>
            <p className="lp-enter inline-flex items-center gap-2.5 rounded-full border border-[#e9c8b4]/30 bg-[#e9c8b4]/10 py-1.5 pr-4 pl-2.5 text-[13px] font-medium text-[#f5dfd1]">
              <span className="lp-pulse-dot size-2 rounded-full bg-lime" />
              For Indian beauty parlours &amp; bridal artists
            </p>

            <h1 className="lp-enter mt-6 text-[2.65rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[4rem]">
              Your parlour deserves more than{" "}
              <span className="font-display font-normal tracking-normal text-[#f2d0b9] italic">
                a paper register.
              </span>
            </h1>

            <p className="lp-enter mt-6 max-w-xl text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
              Launch your bridal website, share a luxury digital card, send WhatsApp bills &amp;
              collect UPI advances — all in one app.
            </p>

            <div className="lp-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <StoreButtons tag="web-beauty-hero" />
              <a
                href="/site-preview?template=glow&pack=beauty&plan=standard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/[0.09]"
              >
                See live demo <ArrowUpRight className="size-4 text-lime" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] text-white/65">
              <li className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-lime" /> Free billing &amp; card
              </li>
              <li className="inline-flex items-center gap-1.5">
                <IndianRupee className="size-4 text-lime" /> 0% UPI fees
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Languages className="size-4 text-lime" /> English &amp; हिन्दी
              </li>
            </ul>
          </div>

          {/* Editorial bridal photography collage + live UI overlays */}
          <div className="relative mx-auto w-full max-w-[30rem] lg:max-w-none">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              <div className="relative col-span-7 aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_32px_70px_-20px_rgba(0,0,0,0.65)]">
                <Image
                  src="/site-packs/beauty/hero.webp"
                  alt="Indian bride styled at a beauty parlour"
                  fill
                  priority
                  sizes="(min-width: 1024px) 340px, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4">
                  <p className="text-[10px] font-semibold tracking-[0.16em] text-lime uppercase">
                    Live website
                  </p>
                  <p className="mt-0.5 font-display text-xl text-white italic">
                    Aarohi Beauty Parlour
                  </p>
                </div>
              </div>

              <div className="col-span-5 flex flex-col gap-3.5 pt-6 sm:gap-4">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-white/15 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/site-packs/beauty/mehendi.webp"
                    alt="Bridal mehendi artistry"
                    fill
                    sizes="(min-width: 1024px) 220px, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-white/15 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.6)]">
                  <Image
                    src="/site-packs/beauty/eyes.webp"
                    alt="Bridal eye makeup close-up"
                    fill
                    sizes="(min-width: 1024px) 220px, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating bridal advance bill card */}
            <div className="lp-float absolute -bottom-6 -left-3 z-20 flex items-center gap-3 rounded-2xl border border-black/[0.05] bg-white px-4 py-3 text-zinc-950 shadow-[0_24px_50px_-14px_rgba(0,0,0,0.45)] sm:-left-6">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#25d366] text-white">
                <CheckCheck className="size-5" strokeWidth={2.4} />
              </span>
              <div className="leading-tight">
                <p className="text-[11px] font-medium text-zinc-500">Bridal advance received via UPI</p>
                <p className="text-sm font-semibold text-zinc-950 tabular-nums">
                  ₹5,000 paid · ₹16,000 due
                </p>
              </div>
            </div>

            {/* Floating Google review badge */}
            <div className="lp-float-slow absolute -top-4 right-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-black/[0.05] bg-white px-3.5 py-2.5 text-zinc-950 shadow-[0_20px_45px_-14px_rgba(0,0,0,0.4)] sm:flex">
              <span className="flex size-8 items-center justify-center rounded-xl bg-[#fff4d6] text-[#d97706]">
                <Star className="size-4 fill-current" />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-semibold text-zinc-950">4.9 ★ on Google</p>
                <p className="text-[11px] text-zinc-500">Auto-shown on your site</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <svg
        aria-hidden
        viewBox="0 0 1440 64"
        preserveAspectRatio="none"
        className="relative z-30 -mt-px block h-10 w-full fill-[#fdf8f4] sm:h-16"
      >
        <path d="M0 64V40C240 8 480 0 720 0s480 8 720 40v24H0Z" />
      </svg>
    </section>
  );
}

function ParlourWebsiteSection() {
  return (
    <section id="website" className="relative overflow-hidden bg-[#fdf8f4] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Your parlour website"
          title="Brides look you up"
          accent="before they book."
          body="Ready with bridal services, photos &amp; prices. Edit anytime from your phone."
        />

        {/* Real Live Demo Cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {WEBSITE_DEMOS.map((demo, index) => (
            <a
              key={demo.href}
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` }}
              className="group relative flex h-[26rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-forest-deep p-6 text-white shadow-[0_28px_60px_-24px_rgba(42,18,24,0.35)] ring-1 ring-black/5"
            >
              <Image
                src={demo.image}
                alt={demo.name}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />

              <div className="relative flex items-center justify-between gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  {demo.badge}
                </span>
                <span className="flex size-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-lime group-hover:text-forest">
                  <ArrowUpRight className="size-4" />
                </span>
              </div>

              <div className="relative">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-lime uppercase">
                  {demo.style}
                </p>
                <p className="mt-2 font-display text-[1.9rem] leading-[1.05] text-white">
                  {demo.tagline}
                </p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 group-hover:text-lime">
                  Open live demo <ArrowUpRight className="size-4" />
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Service pages + Festival offers showcase */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.22fr_0.78fr]">
          <BeautyServicePagesShowcase />

          <div
            data-reveal
            style={{ "--reveal-delay": "90ms" }}
            className="flex flex-col justify-between gap-6 rounded-[2rem] bg-[#2a0d14] p-7 text-[#fbf4e9] shadow-[0_28px_60px_-24px_rgba(42,13,20,0.45)] sm:p-9"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5c17b]/15 px-3 py-1 text-xs font-semibold text-[#e5c17b]">
                <BadgePercent className="size-3.5" /> Festival &amp; bridal offers
              </span>
              <h3 className="mt-4 font-display text-[2rem] leading-[1.08] text-white">
                Run Diwali &amp;{" "}
                <span className="text-[#e5c17b] italic">bridal offers</span> automatically.
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#e8d5cc]">
                Add up to 3 offer banners — they hide automatically when the offer ends.
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-2xl border border-[#e5c17b]/25 bg-white/[0.06] px-4 py-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#e5c17b] uppercase">Active offer</p>
                  <span className="text-[11px] text-white/60">Auto-hides 30 Nov</span>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  Bridal HD Makeup · Free trial + saree draping
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <Star className="size-5 shrink-0 fill-[#e5c17b] text-[#e5c17b]" />
                <p className="text-xs leading-snug text-white/80">
                  Every bill includes a <strong className="text-white">“Rate us on Google”</strong>{" "}
                  link to grow your reviews.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeautyCardsSection() {
  return (
    <section id="cards" className="relative isolate overflow-hidden bg-forest-deep py-24 text-white sm:py-32">
      <div aria-hidden className="lp-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="absolute top-1/4 right-[-12%] -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(233,200,180,0.18),transparent_65%)] blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          tone="light"
          eyebrow="Digital business cards"
          title="6 designer business cards"
          accent="crafted for beauty."
          body="Start with a free card in 1 minute, or unlock 6 beauty themes in Premium. Tap any card to preview."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BEAUTY_CARDS.map((card, index) => (
            <a
              key={card.id}
              href={`/c/preview/${card.id}`}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ "--reveal-delay": `${(index % 3) * 80}ms` }}
              className="group flex flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 transition-[transform,background-color,border-color] duration-300 hover:-translate-y-1.5 hover:border-lime/40 hover:bg-white/[0.07]"
            >
              <div className="relative aspect-[9/14] w-full overflow-hidden rounded-[1.5rem] bg-forest shadow-2xl">
                <Image
                  src={`/card-previews/${card.id}.webp`}
                  alt={`${card.name} — ${card.category} digital business card`}
                  fill
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pt-12">
                  <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    {card.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-forest">
                    Live demo <ArrowUpRight className="size-3" />
                  </span>
                </div>
              </div>

              <div className="px-2 pt-4 pb-1">
                <p className="text-lg font-semibold text-white">{card.name}</p>
                <p className="mt-0.5 text-sm text-white/60">{card.note}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Highlights strip under the 6 cards */}
        <div
          data-reveal
          className="mt-12 grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 sm:grid-cols-3 sm:p-8"
        >
          <div className="flex gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
              <ContactRound className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-white">1-tap Save Contact</p>
              <p className="mt-1 text-sm text-white/65">
                Clients save your number, address &amp; Instagram in one tap.
              </p>
            </div>
          </div>
          <div className="flex gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
              <QrCode className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-white">Mirror QR mode</p>
              <p className="mt-1 text-sm text-white/65">
                Show your QR in-app so walk-in clients scan &amp; save.
              </p>
            </div>
          </div>
          <div className="flex gap-3.5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lime/15 text-lime">
              <CalendarCheck2 className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-white">Live hours &amp; holidays</p>
              <p className="mt-1 text-sm text-white/65">
                Show “By appointment” or “Closed Tuesday” right at the top.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BillingAndQrSection() {
  return (
    <section id="billing" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Free forever in the app"
          title="Bills, advances &amp; UPI"
          accent="made easy."
          body="Track bridal advances, send WhatsApp bills &amp; print a branded UPI QR for your counter."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Card 1: Bridal advances & WhatsApp bill */}
          <div
            data-reveal
            className="flex flex-col justify-between rounded-[2rem] border border-black/[0.05] bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,48,31,0.22)] sm:p-8"
          >
            <div>
              <span className="flex size-11 items-center justify-center rounded-2xl bg-lime-soft text-forest">
                <WhatsAppIcon className="size-5 text-[#25d366]" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
                Bridal advances &amp; balances
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
                Record token advances on booking day. Track what’s paid and send polite WhatsApp
                reminders.
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-zinc-100 bg-[#fafaf8] p-4">
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span className="font-semibold text-zinc-800">Riya Verma · Bridal HD</span>
                <span>18 Nov</span>
              </div>
              <div className="my-3 border-t border-dashed border-zinc-200" />
              <div className="flex items-baseline justify-between text-sm">
                <span className="text-zinc-500">Package total</span>
                <span className="font-semibold text-zinc-950 tabular-nums">₹21,000</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between text-sm">
                <span className="text-zinc-500">Advance paid (UPI)</span>
                <span className="font-semibold text-mint tabular-nums">₹5,000</span>
              </div>
              <div className="mt-1 flex items-baseline justify-between text-sm">
                <span className="text-zinc-500">Balance due on wedding day</span>
                <span className="font-semibold text-zinc-950 tabular-nums">₹16,000</span>
              </div>
            </div>
          </div>

          {/* Card 3: Branded Beauty Counter QR Posters */}
          <div
            data-reveal
            style={{ "--reveal-delay": "180ms" }}
            className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-black/[0.05] bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,48,31,0.22)] sm:p-8"
          >
            <div>
              <span className="flex size-11 items-center justify-center rounded-2xl bg-lime-soft text-forest">
                <QrCode className="size-5" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-950">
                Beauty QR posters
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
                Skip ugly plastic stands. Print a pretty parlour UPI poster for your counter.
              </p>
            </div>

            <div className="mt-6 flex items-end justify-center gap-3.5 pt-2">
              <div className="relative aspect-[390/843] w-[6.5rem] -rotate-[4deg] overflow-hidden rounded-[1.15rem] shadow-[0_18px_36px_-14px_rgba(11,48,31,0.45)] ring-1 ring-black/10">
                <Image
                  src="/landing/qr/beauty.webp"
                  alt="Beauty parlour UPI QR poster"
                  fill
                  sizes="110px"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative aspect-[390/843] w-[6.5rem] rotate-[4deg] overflow-hidden rounded-[1.15rem] shadow-[0_18px_36px_-14px_rgba(11,48,31,0.45)] ring-1 ring-black/10">
                <Image
                  src="/landing/qr/salon.webp"
                  alt="Salon UPI QR poster"
                  fill
                  sizes="110px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BeautyPricingSection() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-[#fdf8f4] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Simple yearly pricing"
          title="Start free."
          accent="Upgrade when you're ready."
          body="Bills, UPI QR, bridal advances &amp; your classic card are free forever. Add a website anytime."
        />

        <div className="mt-14 space-y-8">
          {/* Free app strip */}
          <div
            data-reveal
            className="rounded-[2rem] border border-[#e9d8cc] bg-white p-7 shadow-[0_20px_50px_-30px_rgba(42,18,24,0.18)] sm:p-9"
          >
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-forest">
                  Free forever
                </span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950">
                  MoneyKit App
                </h3>
                <p className="mt-1 text-sm text-zinc-500">
                  Bills, bridal advances &amp; your free card.
                </p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-semibold tracking-[-0.04em] text-zinc-950">₹0</span>
                  <span className="text-sm font-medium text-zinc-500">forever</span>
                </p>
                <a
                  href={installHref("web-beauty-pricing")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-2xl bg-zinc-950 px-7 text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-black"
                >
                  Download free
                </a>
              </div>

              <ul className="grid gap-x-6 gap-y-3 border-t border-zinc-100 pt-6 sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                {FREE_FEATURES.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-snug text-zinc-700">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime-soft text-forest">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3 yearly plans */}
          <div className="grid gap-6 md:grid-cols-3">
            {WEBSITE_PLANS.map((plan) => {
              const dark = Boolean(plan.featured);
              const perMonth = Math.round(plan.yearly / 12);
              return (
                <div
                  key={plan.id}
                  data-reveal
                  className={cn(
                    "relative flex flex-col rounded-[2rem] p-7 sm:p-8",
                    dark
                      ? "bg-forest text-white shadow-[0_36px_70px_-28px_rgba(11,48,31,0.65)]"
                      : "border border-[#e9d8cc] bg-white shadow-[0_20px_50px_-30px_rgba(42,18,24,0.18)]",
                  )}
                >
                  {dark ? (
                    <>
                      <div
                        aria-hidden
                        className="lp-grid pointer-events-none absolute inset-0 rounded-[2rem] opacity-70"
                      />
                      <p className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-forest shadow-lg">
                        <Crown className="size-3.5" /> Best for beauty parlours
                      </p>
                    </>
                  ) : null}

                  <div className="relative flex flex-1 flex-col">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className={cn("mt-1 text-sm", dark ? "text-white/65" : "text-zinc-500")}>
                      {plan.tagline}
                    </p>
                    <p className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-5xl font-semibold tracking-[-0.04em] tabular-nums">
                        {formatRupees(plan.yearly)}
                      </span>
                      <span className={cn("text-sm font-medium", dark ? "text-white/60" : "text-zinc-500")}>
                        /year
                      </span>
                    </p>
                    <p className={cn("mt-1 text-sm", dark ? "text-lime" : "text-mint")}>
                      Just {formatRupees(perMonth)} a month
                    </p>

                    <div className={cn("my-6 h-px", dark ? "bg-white/10" : "bg-zinc-100")} />

                    {plan.lead ? (
                      <p className={cn("mb-3 text-sm font-semibold", dark ? "text-lime" : "text-zinc-950")}>
                        {plan.lead}
                      </p>
                    ) : null}

                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex gap-2.5 text-[14.5px] leading-snug">
                          <span
                            className={cn(
                              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                              dark ? "bg-lime text-forest" : "bg-lime-soft text-forest",
                            )}
                          >
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          <span className={dark ? "text-white/85" : "text-zinc-700"}>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-8">
                      <Link
                        href={`/website/buy?tier=${plan.id}`}
                        className={cn(
                          "inline-flex h-12 w-full items-center justify-center rounded-2xl text-[15px] font-semibold transition-transform hover:-translate-y-0.5",
                          dark ? "bg-lime text-forest" : "bg-zinc-950 text-white hover:bg-black",
                        )}
                      >
                        Buy {plan.name} yearly
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function BeautyFaqSection() {
  return (
    <section id="faq" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHeading eyebrow="Questions" title="Made for parlours," accent="answered clearly." />
        <div className="mt-12 space-y-3">
          {BEAUTY_FAQS.map((item, index) => (
            <FaqItem
              key={item.q}
              question={item.q}
              answer={item.a}
              style={{ "--reveal-delay": `${index * 50}ms` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BeautyFinalCta() {
  return (
    <section className="bg-cream px-5 pb-24 sm:pb-32">
      <div
        data-reveal
        className="relative isolate mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-forest px-7 py-14 text-white sm:px-14 sm:py-16"
      >
        <div aria-hidden className="lp-grid absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="absolute -top-1/2 right-[-10%] -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(233,200,180,0.28),transparent_65%)] blur-2xl"
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-lime/10 px-3.5 py-1 text-xs font-semibold text-lime">
              <Sparkles className="size-3.5" /> Ready in minutes
            </p>
            <h2 className="mt-5 text-[2.25rem] leading-[1.03] font-semibold tracking-[-0.035em] text-balance sm:text-5xl">
              Ready before your next{" "}
              <span className="font-display font-normal tracking-normal text-[#f2d0b9] italic">
                bridal booking.
              </span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Download MoneyKit free, make your digital card and preview your parlour website on
              your phone.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <StoreButtons tag="web-beauty-cta" />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/85 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="size-5 text-[#25d366]" />
                Chat with us on WhatsApp
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] border border-white/15">
              <Image
                src="/site-packs/beauty/engagement.webp"
                alt="Engagement makeup look"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
            <div className="relative mt-6 aspect-[3/4] overflow-hidden rounded-[1.5rem] border border-white/15">
              <Image
                src="/site-packs/beauty/hairstyle.webp"
                alt="Bridal hairstyling with flowers"
                fill
                sizes="220px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BeautyParloursLanding() {
  return (
    <>
      <BeautyHeader />
      <main>
        <BeautyHero />
        <ParlourWebsiteSection />
        <BeautyCardsSection />
        <BillingAndQrSection />
        <BeautyPricingSection />
        <BeautyFaqSection />
        <BeautyFinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
