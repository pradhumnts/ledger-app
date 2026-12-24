"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Lock, Search } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { cn } from "@/lib/utils";

const CYCLE_MS = 2500;
const FADE_MS = 220;

const SERVICES = [
  {
    id: "bridal",
    short: "Bridal Makeup",
    title: "Bridal HD & Airbrush",
    slug: "/bridal-makeup",
    price: "₹21,000",
    image: "/site-packs/beauty/bridal.webp",
    inclusions: ["HD or Airbrush finish", "Hairstyling & dupatta setting"],
  },
  {
    id: "pre-bridal",
    short: "Pre-Bridal",
    title: "Pre-Bridal Glow",
    slug: "/pre-bridal",
    price: "₹12,000",
    image: "/site-packs/beauty/about.webp",
    inclusions: ["Facials & body polishing", "Manicure, pedicure & hair spa"],
  },
  {
    id: "mehendi",
    short: "Bridal Mehendi",
    title: "Bridal Mehendi Art",
    slug: "/bridal-mehendi",
    price: "₹5,100",
    image: "/site-packs/beauty/mehendi.webp",
    inclusions: ["Full hands & feet designs", "Dark-stain organic henna"],
  },
  {
    id: "engagement",
    short: "Engagement",
    title: "Engagement & Reception",
    slug: "/engagement",
    price: "₹8,000",
    image: "/site-packs/beauty/engagement.webp",
    inclusions: ["Soft glam or evening makeup", "Curls, waves or sleek bun"],
  },
  {
    id: "hairstyling",
    short: "Hair & Draping",
    title: "Hair & Saree Draping",
    slug: "/hair-draping",
    price: "₹1,500",
    image: "/site-packs/beauty/hairstyle.webp",
    inclusions: ["Gajra bun, braid or waves", "Any saree or lehenga drape"],
  },
  {
    id: "party",
    short: "Party Makeup",
    title: "Party & Sangeet Look",
    slug: "/party-makeup",
    price: "₹3,500",
    image: "/site-packs/beauty/eyes.webp",
    inclusions: ["Smokey or dewy glam", "Blow-dry & group discounts"],
  },
];

export function BeautyServicePagesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef(null);
  const fadeTimer = useRef(null);

  const active = SERVICES[activeIndex] || SERVICES[0];

  const switchTo = (nextIndex) => {
    if (nextIndex === activeIndex) return;
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    setFading(true);
    fadeTimer.current = setTimeout(() => {
      setActiveIndex(nextIndex);
      setFading(false);
    }, FADE_MS);
  };

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => {
      setFading(true);
      fadeTimer.current = setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % SERVICES.length);
        setFading(false);
      }, FADE_MS);
    }, CYCLE_MS);
    return () => {
      clearInterval(id);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, [paused]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      if (fadeTimer.current) clearTimeout(fadeTimer.current);
    };
  }, []);

  const handleSelect = (idx) => {
    switchTo(idx);
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 6000);
  };

  return (
    <div
      data-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="rounded-[2rem] border border-[#e9d8cc] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(42,18,24,0.22)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-forest">
          <Search className="size-3.5" /> Up to 8 spotlight looks · Found on Google
        </span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[1.8rem]">
        Show off every look.{" "}
        <span className="font-display font-normal text-mint italic">Get booked faster.</span>
      </h3>

      <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
        Send brides straight to bridal, mehendi or pre-bridal — photos, rates &amp; WhatsApp booking
        ready.
      </p>

      {/* Interactive service selector tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        {SERVICES.map((item, idx) => {
          const selected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(idx)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-1.5 text-xs font-semibold transition-all duration-300 sm:text-[13px]",
                selected
                  ? "border-forest bg-forest text-white shadow-md"
                  : "border-[#e9d8cc] bg-[#fdfaf7] text-zinc-700 hover:border-forest/40 hover:bg-white",
              )}
            >
              <span className="relative size-6 overflow-hidden rounded-full ring-1 ring-black/10">
                <Image src={item.image} alt="" fill sizes="24px" className="object-cover" />
              </span>
              <span>{item.short}</span>
            </button>
          );
        })}
      </div>

      {/* Live mini preview with smooth cross-fade */}
      <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-[#eadbd0] bg-[#fdfaf7] shadow-[0_18px_40px_-24px_rgba(42,18,24,0.28)]">
        {/* Minimal URL strip */}
        <div className="flex items-center justify-between gap-3 border-b border-[#efe3da] bg-white px-4 py-2.5">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span className="flex shrink-0 gap-1.5" aria-hidden>
              <span className="size-2.5 rounded-full bg-[#f4c6b8]" />
              <span className="size-2.5 rounded-full bg-[#f3dfa2]" />
              <span className="size-2.5 rounded-full bg-[#bfe5a8]" />
            </span>
            <span className="ml-1 flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden rounded-full bg-[#f6f4f1] px-3 py-1 text-xs font-medium text-zinc-600">
              <Lock className="size-3 shrink-0 text-mint" />
              <span
                className={cn(
                  "min-w-0 truncate whitespace-nowrap transition-opacity duration-200",
                  fading ? "opacity-0" : "opacity-100",
                )}
              >
                yourparlour.com<strong className="font-semibold text-zinc-950">{active.slug}</strong>
              </span>
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1" aria-hidden>
            {SERVICES.map((item, idx) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === activeIndex ? "w-4 bg-forest" : "w-1.5 bg-[#e3d2c6]",
                )}
              />
            ))}
          </span>
        </div>

        {/* Cross-fading photo + tight info */}
        <div className="grid gap-5 p-4 sm:grid-cols-[0.92fr_1.08fr] sm:items-center sm:p-5">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-forest sm:aspect-[4/4]">
            {SERVICES.map((item, idx) => (
              <Image
                key={item.id}
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 640px) 260px, 90vw"
                className={cn(
                  "object-cover transition-opacity duration-500 ease-out",
                  idx === activeIndex ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              />
            ))}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span
              className={cn(
                "absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-zinc-950 shadow tabular-nums transition-opacity duration-200",
                fading ? "opacity-0" : "opacity-100",
              )}
            >
              From {active.price}
            </span>
          </div>

          <div
            className={cn(
              "flex flex-col transition-opacity duration-200",
              fading ? "opacity-0" : "opacity-100",
            )}
          >
            <h4 className="font-display text-[1.85rem] leading-[1.06] text-zinc-950">
              {active.title}
            </h4>

            <ul className="mt-3.5 space-y-2">
              {active.inclusions.map((line) => (
                <li key={line} className="flex items-center gap-2.5 text-sm text-zinc-700">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-lime-soft text-forest">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#25d366] px-4 text-xs font-semibold text-white shadow-sm">
                <WhatsAppIcon className="size-4" />
                Book on WhatsApp
              </span>
              <a
                href="/site-preview?template=glow&pack=beauty&plan=standard"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1 rounded-xl border border-[#e3d2c6] bg-white px-3.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-forest/40 hover:text-forest"
              >
                Live demo <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
