"use client";

import { Check, Sparkles } from "lucide-react";
import { FREE_FEATURES, WEBSITE_PLANS, formatRupees } from "@/lib/landing-pricing";
import { cn } from "@/lib/utils";
import { installHref } from "./primitives";

function FeatureList({ items, dark = false, columns = false }) {
  return (
    <ul className={cn(columns ? "grid gap-x-6 gap-y-3 sm:grid-cols-2" : "space-y-3")}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-snug">
          <span
            className={cn(
              "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
              dark ? "bg-lime text-forest" : "bg-lime-soft text-forest",
            )}
          >
            <Check className="size-3" strokeWidth={3} />
          </span>
          <span className={dark ? "text-white/85" : "text-zinc-700"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Price({ amount, suffix, note, dark, className }) {
  return (
    <div className={cn("mt-6", className)}>
      <p className="flex items-baseline gap-1.5">
        <span className={cn("text-5xl font-semibold tracking-[-0.04em] tabular-nums", dark ? "text-white" : "text-zinc-950")}>
          {amount}
        </span>
        <span className={cn("text-[15px] font-medium", dark ? "text-white/60" : "text-zinc-500")}>{suffix}</span>
      </p>
      <p className={cn("mt-1.5 h-5 text-sm", dark ? "text-lime" : "text-mint")}>{note}</p>
    </div>
  );
}

function PlanCard({ plan }) {
  const dark = Boolean(plan.featured);
  const perMonth = Math.round(plan.yearly / 12);
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[2rem] p-7 sm:p-8",
        dark
          ? "bg-forest text-white shadow-[0_40px_80px_-30px_rgba(11,48,31,0.7)]"
          : "border border-black/[0.06] bg-white shadow-[0_20px_60px_-30px_rgba(11,48,31,0.25)]",
      )}
    >
      {dark ? (
        <>
          <div aria-hidden className="lp-grid pointer-events-none absolute inset-0 rounded-[2rem] opacity-70" />
          <p className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap text-forest shadow-lg">
            <Sparkles className="size-3.5" /> Most popular
          </p>
        </>
      ) : null}
      <div className="relative flex flex-1 flex-col">
        <h3 className="text-lg font-semibold">{plan.name}</h3>
        <p className={cn("mt-1 text-sm", dark ? "text-white/65" : "text-zinc-500")}>{plan.tagline}</p>
        <Price
          dark={dark}
          amount={formatRupees(plan.yearly)}
          suffix="/year"
          note={`Just ${formatRupees(perMonth)} a month`}
        />
        <div className={cn("my-7 h-px", dark ? "bg-white/10" : "bg-zinc-100")} />
        {plan.lead ? (
          <p className={cn("mb-3 text-sm font-semibold", dark ? "text-lime" : "text-zinc-950")}>{plan.lead}</p>
        ) : null}
        <FeatureList items={plan.features} dark={dark} />
        <div className="mt-auto">
          <a
            href={`/website/buy?tier=${plan.id}`}
            className={cn(
              "mt-8 inline-flex h-12 w-full items-center justify-center rounded-2xl text-[15px] font-semibold transition-[translate,background-color] duration-200 hover:-translate-y-0.5",
              dark ? "bg-lime text-forest" : "bg-zinc-950 text-white hover:bg-black",
            )}
          >
            Buy yearly
          </a>
        </div>
      </div>
    </div>
  );
}

function FreePlan() {
  return (
    <div className="rounded-[2rem] border border-black/[0.06] bg-white p-7 shadow-[0_20px_60px_-30px_rgba(11,48,31,0.2)] sm:p-8 lg:p-10">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-forest">
            Free forever
          </p>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950">MoneyKit app</h3>
          <p className="mt-1.5 text-[15px] text-zinc-500">Everything to bill and get paid.</p>
          <Price amount="₹0" suffix="forever" note="No card needed" className="mt-5" />
          <a
            href={installHref("web-pricing")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-zinc-950 text-[15px] font-semibold text-white transition-[translate,background-color] duration-200 hover:-translate-y-0.5 hover:bg-black sm:w-auto sm:min-w-[12rem] sm:px-8"
          >
            Download free
          </a>
        </div>
        <div className="border-t border-zinc-100 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
          <FeatureList items={FREE_FEATURES} columns />
        </div>
      </div>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <div
        aria-hidden
        className="absolute top-0 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(200,232,106,0.35),transparent_65%)] blur-2xl"
      />
      <div className="relative mx-auto max-w-6xl px-5">
        <div data-reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full bg-forest/[0.07] px-3 py-1 text-xs font-semibold tracking-wide text-forest">
            <span className="size-1.5 rounded-full bg-mint" /> Pricing
          </p>
          <h2 className="mt-4 text-[2.1rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance text-zinc-950 sm:text-5xl">
            Billing is free.{" "}
            <span className="mt-1 inline-block font-display leading-[1.15] font-normal tracking-normal text-wrap text-mint italic sm:mt-0 sm:leading-[1.05]">
              Grow from less than{" "}
              <span className="whitespace-nowrap">
                a{" "}
                <span className="relative isolate inline-block px-[0.08em] text-forest">
                  <span
                    aria-hidden
                    className="lp-mark absolute inset-x-[-0.12em] bottom-[0.06em] -z-10 h-[0.5em] -rotate-[1.5deg] rounded-[0.2em] bg-lime"
                  />
                  cold coffee
                </span>
                <span className="ml-[0.12em]">.</span>
              </span>
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-pretty text-zinc-600 sm:text-lg">
            Use MoneyKit for bills, dues and UPI at no cost. Add a plan when you’re ready to grow — on the web or in the
            app.
          </p>
        </div>

        <div data-reveal className="mt-14 space-y-10">
          <FreePlan />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch lg:gap-7">
            {WEBSITE_PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-zinc-500">
          Yearly plans renew automatically. Buy on the web with Razorpay, or inside the app through Google Play / the App
          Store. Cancel anytime from your plan page or the store.
        </p>
      </div>
    </section>
  );
}
