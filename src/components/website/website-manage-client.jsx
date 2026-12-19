"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, ShieldCheck, Sparkles } from "lucide-react";
import { cancelSitePlan, fetchSiteAccess } from "@/lib/buy-site-plan";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { requestPhoneOtp, verifyPhoneOtp } from "@/lib/supabase/sign-in";
import { APP_SITE_URL } from "@/lib/branding";
import { formatRupees, WEBSITE_PLANS } from "@/lib/landing-pricing";
import { installHref } from "@/components/landing/primitives";
import { WebsiteCheckoutHeader } from "@/components/website/website-checkout-header";
import { cn } from "@/lib/utils";

function digitsOnly(value) {
  return String(value || "").replace(/\D/g, "").slice(-10);
}

function formatExpiry(value) {
  if (!value) return "";
  try {
    return new Date(value).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function storeLabel(store) {
  if (store === "razorpay") return "Web (Razorpay)";
  if (store === "apple") return "App Store";
  if (store === "play") return "Google Play";
  return "Store";
}

export function WebsiteManageClient() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [reqId, setReqId] = useState("");
  const [step, setStep] = useState("loading");
  const [access, setAccess] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadAccess = async () => {
    const next = await fetchSiteAccess();
    setAccess(next);
    setStep("ready");
  };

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
      if (!data.session?.user) {
        setStep("phone");
        return;
      }
      const mobile = digitsOnly(data.session.user.phone);
      if (mobile) setPhone(mobile);
      try {
        await loadAccess();
      } catch {
        if (!cancelled) setStep("phone");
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
        await loadAccess();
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
      await loadAccess();
    } catch (err) {
      setError(err.message || "Could not verify that code.");
    } finally {
      setBusy(false);
    }
  };

  const cancelPlan = async () => {
    if (access?.store !== "razorpay") return;
    if (!window.confirm("Cancel auto-renew? Your website stays live until the paid year ends.")) {
      return;
    }
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const payload = await cancelSitePlan({
        subscriptionId: access.subscriptionId || "",
        purchaseToken: access.purchaseToken || "",
      });
      setAccess(payload.access || null);
      setMessage("Auto-renew is off. Your plan stays active until the date below.");
    } catch (err) {
      setError(err.message || "Could not cancel.");
    } finally {
      setBusy(false);
    }
  };

  const planMeta = WEBSITE_PLANS.find((plan) => plan.id === access?.tier);
  const heading =
    step === "otp"
      ? "Enter the code."
      : step === "phone"
        ? "Sign in to manage."
        : access?.active
          ? "Your plan"
          : "Your plan";

  const subcopy =
    step === "otp"
      ? `We sent a 6-digit code to +91 ${phone}.`
      : step === "phone"
        ? "Use the same mobile number you use in the MoneyKit app."
        : "Plans bought on the web are managed here. Play and App Store plans cancel in the store.";

  return (
    <div className="relative min-h-dvh overflow-hidden bg-paper text-[#141816]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(200,232,106,0.28),transparent_65%)] blur-2xl"
      />
      <WebsiteCheckoutHeader active="manage" />

      <main className="relative mx-auto max-w-5xl px-5 pt-10 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-14">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:max-w-none lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-forest/[0.07] px-3 py-1 text-xs font-semibold tracking-wide text-forest">
            <span className="size-1.5 rounded-full bg-mint" /> Account
          </p>
          <h1 className="mt-4 text-[2rem] leading-[1.1] font-semibold tracking-[-0.03em] text-zinc-950 sm:text-[2.35rem]">
            {heading}
          </h1>
          <p className="mt-2 text-[15px] leading-relaxed text-pretty text-zinc-600 sm:text-base">{subcopy}</p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
          <aside className="order-2 lg:order-1">
            {step === "ready" && access?.active && planMeta ? (
              <div
                className={cn(
                  "relative overflow-hidden rounded-[1.75rem] p-6 sm:p-7",
                  planMeta.featured
                    ? "bg-forest text-white shadow-[0_28px_60px_-28px_rgba(11,48,31,0.55)]"
                    : "border border-black/[0.06] bg-white shadow-[0_20px_50px_-30px_rgba(11,48,31,0.3)]",
                )}
              >
                {planMeta.featured ? (
                  <>
                    <div aria-hidden className="lp-grid pointer-events-none absolute inset-0 opacity-60" />
                    <p className="relative mb-4 inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1 text-xs font-semibold text-forest">
                      <Sparkles className="size-3.5" /> {planMeta.name}
                    </p>
                  </>
                ) : (
                  <p className="mb-3 text-sm font-semibold text-mint">{planMeta.name}</p>
                )}
                <div className="relative">
                  <p className="text-2xl font-semibold tracking-tight">What’s included</p>
                  <ul className="mt-5 space-y-2.5">
                    {(planMeta.lead
                      ? [planMeta.lead, ...planMeta.features]
                      : planMeta.features
                    ).map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[14px] leading-snug">
                        <span
                          className={cn(
                            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                            planMeta.featured ? "bg-lime text-forest" : "bg-lime-soft text-forest",
                          )}
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        <span className={planMeta.featured ? "text-white/85" : "text-zinc-700"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-30px_rgba(11,48,31,0.28)] sm:p-7">
                <p className="text-sm font-semibold text-mint">Yearly website plans</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
                  Basic, Standard & Premium
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  From {formatRupees(WEBSITE_PLANS[0].yearly)} / year. Publish from the MoneyKit app after you buy.
                </p>
                <ul className="mt-6 space-y-3">
                  {WEBSITE_PLANS.map((plan) => (
                    <li
                      key={plan.id}
                      className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-3 first:border-t-0 first:pt-0"
                    >
                      <div>
                        <p className="font-semibold text-zinc-950">{plan.name}</p>
                        <p className="text-sm text-zinc-500">{plan.tagline}</p>
                      </div>
                      <p className="shrink-0 text-sm font-semibold tabular-nums text-zinc-950">
                        {formatRupees(plan.yearly)}
                        <span className="text-xs font-medium text-zinc-500">/yr</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
              <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-forest" />
              Only web (Razorpay) renewals cancel here. Store purchases stay in Play / App Store.
            </p>
          </aside>

          <section className="order-1 lg:order-2">
            {step === "loading" ? (
              <div className="rounded-[1.75rem] border border-black/[0.06] bg-white/80 p-8 text-center text-sm text-zinc-500 shadow-[0_16px_40px_-28px_rgba(11,48,31,0.3)]">
                Loading your plan…
              </div>
            ) : null}

            {step === "phone" ? (
              <form
                onSubmit={sendCode}
                className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-8"
              >
                <p className="text-sm font-semibold text-zinc-950">Mobile number</p>
                <p className="mt-1 text-sm text-zinc-500">We’ll text a one-time code to confirm it’s you.</p>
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
                  {busy ? "Checking…" : "Verify"}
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

            {step === "ready" ? (
              <div className="rounded-[1.75rem] border border-black/[0.06] bg-white p-6 shadow-[0_20px_50px_-28px_rgba(11,48,31,0.28)] sm:p-8">
                {access?.active ? (
                  <>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="inline-flex items-center gap-1.5 rounded-full bg-lime-soft px-3 py-1 text-xs font-semibold text-forest">
                          <Check className="size-3.5" strokeWidth={3} />
                          Active
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950">
                          {planMeta?.name || `${access.tier} plan`}
                        </h2>
                        <p className="mt-1 text-sm text-zinc-500">Billed via {storeLabel(access.store)}</p>
                      </div>
                      {phone ? (
                        <p className="text-right text-xs text-zinc-500">
                          Signed in
                          <br />
                          <span className="font-medium text-zinc-700">+91 {phone}</span>
                        </p>
                      ) : null}
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {access.expiresAt ? (
                        <div className="rounded-2xl bg-zinc-50 px-4 py-3">
                          <p className="text-xs font-medium text-zinc-500">
                            {access.autoRenewing ? "Renews on" : "Active until"}
                          </p>
                          <p className="mt-0.5 text-[15px] font-semibold text-zinc-950">
                            {formatExpiry(access.expiresAt)}
                          </p>
                        </div>
                      ) : null}
                      {planMeta ? (
                        <div className="rounded-2xl bg-zinc-50 px-4 py-3">
                          <p className="text-xs font-medium text-zinc-500">Yearly price</p>
                          <p className="mt-0.5 text-[15px] font-semibold tabular-nums text-zinc-950">
                            {formatRupees(planMeta.yearly)}
                          </p>
                        </div>
                      ) : null}
                    </div>

                    {access.store === "razorpay" ? (
                      access.autoRenewing ? (
                        <button
                          type="button"
                          onClick={cancelPlan}
                          disabled={busy}
                          className="mt-6 flex h-12 w-full items-center justify-center rounded-2xl border border-zinc-300 text-[15px] font-semibold text-zinc-800 transition-colors hover:bg-zinc-50 disabled:opacity-50"
                        >
                          {busy ? "Cancelling…" : "Cancel auto-renew"}
                        </button>
                      ) : (
                        <p className="mt-6 rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-600">
                          Auto-renew is already off. Your site stays live until the date above.
                        </p>
                      )
                    ) : (
                      <p className="mt-6 rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-600">
                        Cancel or change this plan in{" "}
                        {access.store === "apple"
                          ? "App Store → Subscriptions"
                          : "Google Play → Subscriptions"}
                        .
                      </p>
                    )}

                    <Link
                      href="/website/buy"
                      className="mt-3 flex h-12 items-center justify-center rounded-2xl bg-forest text-[15px] font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      Change or upgrade plan
                    </Link>
                  </>
                ) : (
                  <>
                    <p className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                      No active plan
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950">
                      Ready when you are
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
                      Buy a yearly plan on the web, then open the app with this number to publish your website.
                    </p>
                    {phone ? (
                      <p className="mt-4 text-sm text-zinc-500">
                        Signed in as <span className="font-medium text-zinc-800">+91 {phone}</span>
                      </p>
                    ) : null}
                    <Link
                      href="/website/buy"
                      className="mt-6 flex h-12 items-center justify-center rounded-2xl bg-lime text-[15px] font-semibold text-forest transition-transform hover:-translate-y-0.5"
                    >
                      See plans
                    </Link>
                    <a
                      href={installHref("web-pricing")}
                      className="mt-3 flex h-12 items-center justify-center rounded-2xl border border-zinc-200 text-[15px] font-semibold text-zinc-800 transition-colors hover:bg-zinc-50"
                    >
                      Get the app
                    </a>
                  </>
                )}
              </div>
            ) : null}

            {message ? (
              <p className="mt-4 rounded-2xl bg-lime-soft px-4 py-3 text-sm font-medium text-forest">{message}</p>
            ) : null}
            {error ? (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>
            ) : null}

            <p className="mt-8 text-center text-xs text-zinc-400 lg:text-left">
              {APP_SITE_URL.replace("https://", "")}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
