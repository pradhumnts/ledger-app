"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { buySitePlan } from "@/lib/buy-site-plan";
import { WEBSITE_PLANS, formatRupees } from "@/lib/landing-pricing";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { requestPhoneOtp, verifyPhoneOtp } from "@/lib/supabase/sign-in";
import { installHref } from "@/components/landing/primitives";
import { WebsiteCheckoutHeader } from "@/components/website/website-checkout-header";
import { cn } from "@/lib/utils";

function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "").slice(-10);
}

function StepPill({ label, active, done }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        active
          ? "bg-forest text-white"
          : done
            ? "bg-lime-soft text-forest"
            : "bg-zinc-100 text-zinc-500",
      )}
    >
      {done && !active ? <Check className="size-3" strokeWidth={3} /> : null}
      {label}
    </span>
  );
}

function PlanSummaryCard({ plan }) {
  const perMonth = Math.round(plan.yearly / 12);
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7",
        plan.featured
          ? "bg-forest text-white shadow-[0_28px_60px_-28px_rgba(11,48,31,0.55)]"
          : "border border-black/[0.06] bg-white shadow-[0_20px_50px_-30px_rgba(11,48,31,0.3)]",
      )}
    >
      {plan.featured ? (
        <>
          <div aria-hidden className="lp-grid pointer-events-none absolute inset-0 opacity-60" />
          <p className="relative mb-4 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-forest">
            <Sparkles className="size-3.5" /> Most popular
          </p>
        </>
      ) : null}
      <div className="relative">
        <p className={cn("text-sm font-semibold", plan.featured ? "text-lime" : "text-mint")}>
          Yearly plan
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">{plan.name}</h2>
        <p className={cn("mt-1 text-sm", plan.featured ? "text-white/65" : "text-zinc-500")}>
          {plan.tagline}
        </p>
        <p className="mt-5 flex items-baseline gap-1.5">
          <span className="text-4xl font-semibold tracking-[-0.04em] tabular-nums">
            {formatRupees(plan.yearly)}
          </span>
          <span className={cn("text-sm font-medium", plan.featured ? "text-white/55" : "text-zinc-500")}>
            / year
          </span>
        </p>
        <p className={cn("mt-1 text-sm", plan.featured ? "text-lime" : "text-mint")}>
          Just {formatRupees(perMonth)} a month
        </p>
        <ul className="mt-6 space-y-2.5">
          {(plan.lead ? [plan.lead, ...plan.features.slice(0, 3)] : plan.features.slice(0, 4)).map(
            (feature) => (
              <li key={feature} className="flex gap-2.5 text-[14px] leading-snug">
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                    plan.featured ? "bg-lime text-forest" : "bg-lime-soft text-forest",
                  )}
                >
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className={plan.featured ? "text-white/85" : "text-zinc-700"}>{feature}</span>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}

export function WebsiteBuyClient() {
  const search = useSearchParams();
  const initialTier = search.get("tier") || "premium";
  const [tier, setTier] = useState(
    WEBSITE_PLANS.some((plan) => plan.id === initialTier) ? initialTier : "premium",
  );
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [reqId, setReqId] = useState("");
  const [step, setStep] = useState("loading"); // loading | phone | otp | plans | done
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [access, setAccess] = useState(null);

  const plan = useMemo(
    () =>
      WEBSITE_PLANS.find((item) => item.id === tier) ||
      WEBSITE_PLANS.find((item) => item.featured) ||
      WEBSITE_PLANS[0],
    [tier],
  );

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const supabase = getSupabaseBrowserClient();
      if (!supabase) {
        if (!cancelled) setStep("phone");
        return;
      }
      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      if (data.session?.user) {
        const mobile = digitsOnly(data.session.user.phone);
        if (mobile) setPhone(mobile);
        setStep("plans");
      } else {
        setStep("phone");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const sendCode = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = await requestPhoneOtp(phone);
      if (result.alreadyVerified) {
        setStep("plans");
        return;
      }
      setReqId(result.reqId || "");
      setStep("otp");
    } catch (err) {
      setError(err.message || "Could not send the code.");
    } finally {
      setBusy(false);
    }
  };

  const confirmCode = async (event) => {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await verifyPhoneOtp(phone, otp, reqId);
      setStep("plans");
    } catch (err) {
      setError(err.message || "Could not verify that code.");
    } finally {
      setBusy(false);
    }
  };

  const pay = async () => {
    setError("");
    setBusy(true);
    try {
      const result = await buySitePlan({ tier, contact: phone });
      setAccess(result.access || null);
      setStep("done");
    } catch (err) {
      if (String(err.message) === "cancelled") return;
      if (String(err.message) === "buyNeedLogin") {
        setStep("phone");
        setError("Sign in again to finish buying.");
        return;
      }
      setError(err.message || "Payment failed.");
    } finally {
      setBusy(false);
    }
  };

  const signedIn = step === "plans" || step === "done";
  const heading =
    step === "done"
      ? "You’re set."
      : step === "plans"
        ? "Confirm and pay."
        : step === "otp"
          ? "Enter the code."
          : "Sign in to continue.";

  const subcopy =
    step === "done"
      ? "Your yearly plan is active. Open the MoneyKit app with this number to publish."
      : step === "plans"
        ? "Pick a yearly plan, then pay securely with Razorpay."
        : step === "otp"
          ? `We sent a 6-digit code to +91 ${phone}.`
          : "Use the same mobile number you use in the MoneyKit app.";

  return (
    <div className="relative min-h-dvh overflow-hidden bg-paper text-[#141816]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(200,232,106,0.28),transparent_65%)] blur-2xl"
      />
      <WebsiteCheckoutHeader active="buy" />

      <main className="relative mx-auto max-w-5xl px-5 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-14">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-none lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
            <StepPill label="1. Sign in" active={step === "phone" || step === "otp" || step === "loading"} done={signedIn} />
            <StepPill label="2. Plan" active={step === "plans"} done={step === "done"} />
            <StepPill label="3. Pay" active={false} done={step === "done"} />
          </div>
          <h1 className="mt-5 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-zinc-950 sm:text-[2.35rem]">
            {heading}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-pretty text-zinc-600 sm:text-base">
            {subcopy}
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
          <aside className="order-2 lg:order-1">
            <PlanSummaryCard plan={plan} />
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-forest" />
              Secure Razorpay checkout. Plans renew yearly until you cancel from Manage plan.
            </p>
          </aside>

          <section className="order-1 lg:order-2">
            {step === "loading" ? (
              <div className="rounded-[1.75rem] border border-black/[0.06] bg-white/80 p-8 text-center text-sm text-zinc-500 shadow-[0_16px_40px_-28px_rgba(11,48,31,0.3)]">
                Checking your login…
              </div>
            ) : null}

            {step === "phone" ? (
              <form
                onSubmit={sendCode}
                className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-8"
              >
                <p className="text-sm font-semibold text-zinc-950">Mobile number</p>
                <p className="mt-1 text-sm text-zinc-500">We’ll text a one-time code. Standard SMS rates may apply.</p>
                <div className="mt-5 flex overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 focus-within:border-forest">
                  <span className="flex items-center border-r border-zinc-200 px-3.5 text-sm font-semibold text-zinc-600">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(digitsOnly(event.target.value))}
                    placeholder="10-digit mobile"
                    className="h-12 min-w-0 flex-1 bg-transparent px-4 text-[16px] outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={busy || phone.length !== 10}
                  className="mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-forest text-[15px] font-semibold text-white transition-[translate,opacity] hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-50"
                >
                  {busy ? "Sending…" : "Send OTP"}
                </button>
              </form>
            ) : null}

            {step === "otp" ? (
              <form
                onSubmit={confirmCode}
                className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-8"
              >
                <p className="text-sm font-semibold text-zinc-950">Verification code</p>
                <p className="mt-1 text-sm text-zinc-500">
                  Sent to <span className="font-medium text-zinc-800">+91 {phone}</span>
                </p>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  value={otp}
                  onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                  placeholder="••••••"
                  className="mt-5 h-14 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 text-center text-[1.35rem] tracking-[0.35em] outline-none focus:border-forest"
                  required
                />
                <button
                  type="submit"
                  disabled={busy || otp.length < 4}
                  className="mt-5 flex h-12 w-full items-center justify-center rounded-2xl bg-forest text-[15px] font-semibold text-white transition-[translate,opacity] hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-50"
                >
                  {busy ? "Checking…" : "Verify and continue"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOtp("");
                    setStep("phone");
                  }}
                  className="mt-3 w-full py-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-800"
                >
                  Change number
                </button>
              </form>
            ) : null}

            {step === "plans" ? (
              <div className="space-y-4">
                <div className="grid gap-2.5">
                  {WEBSITE_PLANS.map((item) => {
                    const selected = item.id === tier;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTier(item.id)}
                        className={cn(
                          "rounded-[1.35rem] border px-4 py-4 text-left transition",
                          selected
                            ? "border-forest bg-white shadow-[0_12px_30px_-18px_rgba(11,48,31,0.4)] ring-1 ring-forest/15"
                            : "border-transparent bg-white/70 hover:border-black/[0.06] hover:bg-white",
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-semibold text-zinc-950">{item.name}</p>
                              {item.featured ? (
                                <span className="rounded-full bg-lime-soft px-2 py-0.5 text-[11px] font-semibold text-forest">
                                  Popular
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-sm text-zinc-500">{item.tagline}</p>
                          </div>
                          <p className="shrink-0 text-[15px] font-semibold tabular-nums text-zinc-950">
                            {formatRupees(item.yearly)}
                            <span className="text-xs font-medium text-zinc-500">/yr</span>
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-7">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">{plan.name}</p>
                      <p className="mt-1 text-3xl font-semibold tracking-[-0.03em] tabular-nums">
                        {formatRupees(plan.yearly)}
                        <span className="ml-1 text-sm font-medium text-zinc-500">/ year</span>
                      </p>
                    </div>
                    {phone ? (
                      <p className="text-right text-xs text-zinc-500">
                        Signed in
                        <br />
                        <span className="font-medium text-zinc-700">+91 {phone}</span>
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={pay}
                    disabled={busy}
                    className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl bg-lime text-[15px] font-semibold text-forest transition-[translate,opacity] hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-50"
                  >
                    {busy ? "Opening payment…" : `Pay ${formatRupees(plan.yearly)} yearly`}
                  </button>
                  <p className="mt-3 text-center text-xs text-zinc-500">
                    Renews every year until you cancel.{" "}
                    <Link href="/website/manage" className="font-medium text-forest underline underline-offset-2">
                      Manage plan
                    </Link>
                  </p>
                </div>
              </div>
            ) : null}

            {step === "done" ? (
              <div className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-8">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold capitalize text-forest">
                  <Check className="size-3.5" strokeWidth={3} />
                  {access?.tier || plan.id} plan active
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">
                  Open MoneyKit on your phone, sign in with +91 {phone || "this number"}, and publish your website from
                  Tools.
                </p>
                <Link
                  href="/website/manage"
                  className="mt-6 flex h-12 items-center justify-center rounded-2xl bg-forest text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                >
                  Manage plan
                </Link>
                <a
                  href={installHref("web-pricing")}
                  className="mt-3 flex h-12 items-center justify-center rounded-2xl border border-zinc-200 text-[15px] font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
                >
                  Get the app
                </a>
              </div>
            ) : null}

            {error ? (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
