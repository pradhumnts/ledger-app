import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  ContactRound,
  MapPin,
  Phone,
  QrCode,
  RefreshCw,
  Share2,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { installHref, SectionHeading } from "./primitives";

const CARD_PREVIEWS = [
  { id: "salon", name: "Soft editorial", category: "Salon & beauty" },
  { id: "clinic", name: "Calm and trustworthy", category: "Doctor & clinic" },
  { id: "firm", name: "Quiet authority", category: "CA & lawyer" },
  { id: "cafe", name: "Warm and appetising", category: "Café & restaurant" },
  { id: "bridal", name: "Royal bridal", category: "Bridal & mehndi" },
  { id: "boutique", name: "Editorial rack", category: "Fashion & boutique" },
  { id: "estate", name: "Sharp and confident", category: "Real estate" },
  { id: "fit", name: "Bold and high-energy", category: "Fitness & coaching" },
  { id: "glam", name: "Mirror glam", category: "Makeup & parlour" },
  { id: "spa", name: "Quiet calm", category: "Spa & wellness" },
  { id: "velvet", name: "Noir atelier", category: "Hair & skin studio" },
  { id: "blush", name: "Rose studio", category: "Nails & lashes" },
  { id: "shop", name: "Neighbourhood desk", category: "Local business" },
];

const POINTS = [
  {
    icon: Sparkles,
    title: "Free card in a minute",
    body: "Add your photo, name and shop details in 4 quick steps.",
  },
  {
    icon: UserPlus,
    title: "One-tap Save Contact",
    body: "Customers save your number straight to their phonebook.",
  },
  {
    icon: QrCode,
    title: "Share by link or QR",
    body: "Send your link on WhatsApp or show your QR in person.",
  },
  {
    icon: Share2,
    title: "WhatsApp, call & maps",
    body: "Calls, WhatsApp, directions and social links in one tap.",
  },
  {
    icon: RefreshCw,
    title: "Always up to date",
    body: "Edit your hours, holiday notice or number anytime.",
  },
  {
    icon: BarChart3,
    title: "See views & saves",
    body: "Track card opens and contact saves live in the app.",
  },
];

function FreeCardMock() {
  return (
    <div className="relative mx-auto w-[17.5rem] sm:w-[19rem]">
      <div
        aria-hidden
        className="absolute inset-[-12%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(200,232,106,0.45),transparent_65%)] blur-2xl"
      />

      <a
        href="/c/preview/moneykit"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#062D1A] p-5 text-[#f4f7f2] shadow-[0_36px_80px_-24px_rgba(6,28,18,0.6)] transition-transform duration-500 hover:-translate-y-1"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_0%,rgba(193,240,127,0.22),transparent_52%)]"
        />
        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-lime">
              <span className="size-1.5 rounded-full bg-lime" />
              Open now
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <span className="relative size-14 shrink-0 overflow-hidden rounded-2xl ring-2 ring-lime/60">
              <Image
                src="/card-demos/salon-meera.jpg"
                alt="Meera Kapoor, Owner at Studio Lumière"
                fill
                sizes="56px"
                className="object-cover object-top"
              />
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold tracking-tight text-white">Meera Kapoor</p>
              <p className="truncate text-xs text-white/70">Owner · Studio Lumière</p>
              <p className="mt-0.5 truncate text-[11px] text-white/50">Bandra West, Mumbai</p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3">
            <p className="text-[10px] font-semibold tracking-[0.14em] text-white/50 uppercase">Call or WhatsApp</p>
            <p className="mt-0.5 text-lg font-semibold tracking-tight tabular-nums text-white">+91 98200 11440</p>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold">
            <span className="flex flex-col items-center gap-1 rounded-xl bg-white/[0.08] py-2.5 text-white/90">
              <WhatsAppIcon className="size-4 text-[#25d366]" />
              WhatsApp
            </span>
            <span className="flex flex-col items-center gap-1 rounded-xl bg-white/[0.08] py-2.5 text-white/90">
              <Phone className="size-4 text-lime" />
              Call
            </span>
            <span className="flex flex-col items-center gap-1 rounded-xl bg-white/[0.08] py-2.5 text-white/90">
              <MapPin className="size-4 text-lime" />
              Directions
            </span>
          </div>

          <div className="mt-4 flex h-11 items-center justify-center gap-2 rounded-2xl bg-lime text-sm font-semibold text-[#062D1A] transition-colors group-hover:bg-[#d5f47d]">
            <ContactRound className="size-4" strokeWidth={2.2} />
            Save contact
          </div>

          <p className="mt-3 flex items-center justify-center gap-1 text-[11px] font-medium text-white/55">
            Tap to try live card <ArrowUpRight className="size-3.5" />
          </p>
        </div>
      </a>

      <div className="lp-float absolute -top-5 -right-8 hidden rounded-2xl border border-black/[0.05] bg-white px-3.5 py-2.5 text-zinc-950 shadow-[0_18px_40px_-14px_rgba(11,48,31,0.35)] sm:flex sm:items-center sm:gap-2.5">
        <span className="flex size-8 items-center justify-center rounded-xl bg-lime-soft text-forest">
          <QrCode className="size-4" />
        </span>
        <span className="leading-tight">
          <span className="block text-[10px] font-medium text-zinc-500">In-app QR mode</span>
          <span className="block text-xs font-semibold">Scan to open card</span>
        </span>
      </div>

      <div className="lp-float-slow absolute -bottom-5 -left-8 hidden rounded-2xl border border-black/[0.05] bg-white px-3.5 py-2.5 text-zinc-950 shadow-[0_18px_40px_-14px_rgba(11,48,31,0.35)] sm:flex sm:items-center sm:gap-2.5">
        <span className="size-2 rounded-full bg-mint" />
        <span className="text-xs font-semibold text-zinc-700">moneykitapp.com/c/lumiere</span>
      </div>
    </div>
  );
}

function CardThemeTile({ id, name, category }) {
  return (
    <a
      href={`/c/preview/${id}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group block w-[11rem] shrink-0 sm:w-[12.5rem]"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] bg-forest shadow-[0_22px_48px_-20px_rgba(11,48,31,0.45)] ring-1 ring-black/[0.08] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2.5 group-hover:shadow-[0_32px_60px_-20px_rgba(11,48,31,0.55)] motion-reduce:transition-none">
        <Image
          src={`/card-previews/${id}.webp`}
          alt={`${category} digital business card design`}
          fill
          sizes="200px"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1 text-[11px] font-semibold text-forest shadow">
            Live demo <ArrowUpRight className="size-3" />
          </span>
        </div>
      </div>
      <div className="mt-3 px-1">
        <p className="truncate text-sm font-semibold text-zinc-950">{category}</p>
        <p className="truncate text-xs text-zinc-500">{name}</p>
      </div>
    </a>
  );
}

export function BusinessCardShowcase() {
  return (
    <section id="card" className="relative isolate overflow-hidden bg-paper py-24 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[26rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(200,232,106,0.32),transparent_65%)] blur-2xl"
      />

      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Digital business card"
          title="Your business card,"
          accent="always in their phone."
          body="Make a free digital business card right in the MoneyKit app. Share your link on WhatsApp or show your QR code — customers save your contact in one tap."
        />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[auto_1fr] lg:gap-20">
          <div data-reveal className="py-2">
            <FreeCardMock />
          </div>

          <div>
            <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {POINTS.map(({ icon: Icon, title, body }, index) => (
                <li
                  key={title}
                  data-reveal
                  style={{ "--reveal-delay": `${(index % 2) * 90}ms` }}
                  className="flex gap-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-lime-soft text-forest ring-1 ring-forest/[0.06]">
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="font-semibold text-zinc-950">{title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600">{body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={installHref("web-card")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-2xl bg-forest px-6 text-[15px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                Create your free card
              </a>
              <a
                href="/c/preview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-1.5 rounded-2xl border border-black/10 bg-white px-5 text-[15px] font-semibold text-zinc-900 transition-colors hover:bg-zinc-50"
              >
                Browse all themes <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div id="card-themes" className="mt-20">
        <div className="mx-auto max-w-6xl px-5 text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-forest/[0.07] px-3.5 py-1.5 text-xs font-semibold text-forest">
            <Sparkles className="size-3.5 text-mint" />
            Free classic card included · 14 designer themes in Premium
          </p>
          <p className="mt-2.5 text-sm text-zinc-600">
            Tap any card design below to open a live interactive demo.
          </p>
        </div>

        <div
          className="lp-marquee-paused mt-6 overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 4%, black 96%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 4%, black 96%, transparent)",
          }}
        >
          <div className="lp-marquee flex w-max pt-4 pb-6" style={{ "--lp-marquee-speed": "75s" }}>
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-5 pr-5">
                {CARD_PREVIEWS.map((card) => (
                  <CardThemeTile key={`${copy}-${card.id}`} {...card} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
