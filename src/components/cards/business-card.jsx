"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Loader2, Navigation, Phone, UserPlus, X } from "lucide-react";
import { formatPhone, initials, mapsHref, resolveCardTemplate, whatsappHref } from "@/lib/cards";
import { PaidCardTemplate } from "@/components/cards/card-templates";
import { ShareButton } from "@/components/cards/share-button";
import { WhatsAppIcon } from "@/components/sites/icons";

function external(href) {
  return /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

/** Forest body, lime band, white ₹. Same mark as the QR code. */
function MoneyKitMark({ className }) {
  return (
    <svg viewBox="210 200 620 620" className={className} aria-hidden>
      <path
        fill="#062D1A"
        d="M290.19 324.63C269.69 324.63 253.29 341.03 253.29 361.53V731.35C253.29 777.27 290.19 814.17 336.11 814.17H703.47C749.39 814.17 786.29 777.27 786.29 731.35V361.53C786.29 341.03 769.89 324.63 749.39 324.63H290.19Z"
      />
      <path
        fill="#062D1A"
        d="M359.89 209.83H679.69C706.75 209.83 728.89 231.97 728.89 259.03V291.83C718.23 287.73 706.75 285.27 694.45 285.27H345.13C332.83 285.27 322.17 287.73 311.51 291.83V259.03C311.51 231.97 332.83 209.83 359.89 209.83Z"
      />
      <path
        fill="#C1F07F"
        stroke="#fff"
        strokeWidth="16.4"
        strokeLinejoin="round"
        d="M336.93 298.39H701.83C729.71 298.39 751.85 320.53 751.85 348.41V392.69C737.91 385.31 722.33 381.21 705.93 381.21H332.83C316.43 381.21 300.85 385.31 286.91 392.69V348.41C286.91 320.53 309.05 298.39 336.93 298.39Z"
      />
      <path fill="#fff" d="M448.45 484.53H591.13L577.19 523.07H462.39L448.45 484.53Z" />
      <path
        fill="#fff"
        d="M476.33 536.19H573.09V551.77L523.07 564.07C516.51 565.71 514.87 571.45 519.79 577.19L573.91 637.05H541.93L476.33 591.13V536.19Z"
      />
    </svg>
  );
}

const CIRCLE =
  "grid size-[52px] place-items-center rounded-full border border-white/15 bg-white/10 text-white";

/**
 * Public card page. Free shops get the MoneyKit forest layout; paid template
 * ids (`salon`, `clinic`, …) render the full-page business-type designs.
 */
export function BusinessCard({ card, url, vcardHref }) {
  const template = resolveCardTemplate(card?.theme);
  if (template !== "moneykit") {
    return <PaidCardTemplate theme={template} card={card} url={url} vcardHref={vcardHref} />;
  }
  return <MoneyKitCard card={card} url={url} vcardHref={vcardHref} />;
}

function MoneyKitCard({ card, url, vcardHref }) {
  const place = [card.title, card.address].filter(Boolean).join(" · ");
  const directions = mapsHref(card);
  const [ownOpen, setOwnOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [androidHint, setAndroidHint] = useState(false);
  const savingTimer = useRef(null);
  const hintTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (savingTimer.current) window.clearTimeout(savingTimer.current);
      if (hintTimer.current) window.clearTimeout(hintTimer.current);
    };
  }, []);

  const handleSaveClick = () => {
    setSaving(true);
    if (savingTimer.current) window.clearTimeout(savingTimer.current);
    savingTimer.current = window.setTimeout(() => setSaving(false), 1600);

    if (typeof navigator === "undefined" || !/Android/i.test(navigator.userAgent)) return;
    setAndroidHint(true);
    if (hintTimer.current) window.clearTimeout(hintTimer.current);
    hintTimer.current = window.setTimeout(() => setAndroidHint(false), 9000);
  };

  const actions = [
    card.whatsapp && { href: whatsappHref(card.whatsapp), label: "WhatsApp", icon: "whatsapp" },
    card.phone && { href: `tel:${card.phone}`, label: "Call", icon: "call" },
    directions && { href: directions, label: "Directions", icon: "directions" },
  ].filter(Boolean);

  return (
    <div className="min-h-dvh bg-[#062D1A] sm:bg-[#ebe9e3] sm:py-10">
      <article className="mx-auto flex min-h-dvh max-w-[440px] flex-col bg-[#062D1A] text-[#f4f7f2] sm:min-h-[790px] sm:overflow-hidden sm:rounded-[2.75rem] sm:shadow-[0_50px_90px_-40px_rgba(6,20,12,0.55)]">
        <div className="relative h-[42vh] min-h-60 max-h-80 shrink-0 bg-[#0a3d24] sm:h-72">
          {card.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.photo} alt="" className="size-full object-cover object-[center_18%]" />
          ) : (
            <span className="c-serif grid size-full place-items-center text-7xl text-[#c1f07f]/80">
              {initials(card.name || card.company)}
            </span>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#062D1A] to-transparent" />
          <button
            type="button"
            onClick={() => setOwnOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={ownOpen}
            aria-label="Get your own business card"
            className="absolute top-[max(1.15rem,env(safe-area-inset-top))] left-5 grid size-11 place-items-center rounded-[14px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition active:scale-95"
          >
            <MoneyKitMark className="size-7" />
          </button>
        </div>

        <div className="flex flex-1 flex-col px-6 pt-1 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          {card.company ? (
            <p className="text-[12px] font-bold tracking-[0.22em] text-[#c1f07f] uppercase">{card.company}</p>
          ) : null}
          <h1 className="c-serif mt-2 text-[2.5rem] leading-none tracking-[-0.03em]">
            {card.name || card.company || "Your name"}
          </h1>
          {place ? <p className="mt-2 text-[15px] leading-snug text-white/60">{place}</p> : null}
          {card.status ? (
            <p className="mt-3.5 inline-flex w-fit items-center gap-2 rounded-full bg-[#c1f07f]/15 px-3 py-1.5 text-[12.5px] font-semibold text-[#c1f07f]">
              <span className="size-1.5 rounded-full bg-current" />
              {card.status}
            </p>
          ) : null}

          {card.phone ? (
            <div className="mt-auto pt-8">
              <p className="text-[12px] font-semibold tracking-[0.16em] text-white/45 uppercase">Mobile</p>
              <a href={`tel:${card.phone}`} className="mt-1 block text-[1.85rem] font-semibold tracking-[-0.03em] tabular-nums">
                {formatPhone(card.phone)}
              </a>
            </div>
          ) : (
            <div className="mt-auto" />
          )}

          {actions.length ? (
            <nav
              aria-label="Reach them"
              className="mt-5 grid gap-2"
              style={{ gridTemplateColumns: `repeat(${actions.length}, minmax(0, 1fr))` }}
            >
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  {...external(action.href)}
                  className="flex flex-col items-center gap-1.5 text-[11.5px] font-medium text-white/75"
                >
                  <span className={CIRCLE}>
                    {action.icon === "whatsapp" ? (
                      <WhatsAppIcon className="size-[22px] text-[#25D366]" />
                    ) : action.icon === "call" ? (
                      <Phone className="size-[18px]" strokeWidth={1.75} />
                    ) : (
                      <Navigation className="size-[18px]" strokeWidth={1.75} />
                    )}
                  </span>
                  {action.label}
                </a>
              ))}
            </nav>
          ) : null}

          <div className="mt-4 flex gap-2">
            <a
              href={vcardHref}
              onClick={handleSaveClick}
              aria-busy={saving || undefined}
              className="flex h-14 flex-1 items-center justify-center gap-2.5 rounded-full bg-[#c1f07f] text-[16px] font-bold text-[#062D1A] transition active:scale-[0.98]"
            >
              {saving ? (
                <>
                  <Loader2 className="size-5 animate-spin" strokeWidth={2.25} />
                  Saving…
                </>
              ) : (
                <>
                  <UserPlus className="size-5" strokeWidth={2} />
                  Save contact
                </>
              )}
            </a>
            <ShareButton
              url={url}
              title={card.name}
              className="grid size-14 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white"
            />
          </div>
          {androidHint ? (
            <div
              role="status"
              className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-[#c1f07f]/25 bg-[#c1f07f]/12 px-3.5 py-2.5 text-[12.5px] leading-snug text-[#f4f7f2]"
            >
              <span>
                Contact file downloaded. Tap <strong className="font-semibold text-[#c1f07f]">Open</strong> to add to Contacts.
              </span>
              <button
                type="button"
                onClick={() => setAndroidHint(false)}
                aria-label="Dismiss"
                className="shrink-0 rounded-full p-1 text-white/60 hover:text-white"
              >
                <X className="size-3.5" />
              </button>
            </div>
          ) : null}
          <p className="mt-3 text-center text-[12px] text-white/40">A MoneyKit card</p>
        </div>
      </article>
      {ownOpen ? <OwnCardDialog onClose={() => setOwnOpen(false)} /> : null}
    </div>
  );
}

/** White sheet that opens from the MoneyKit mark. Same job as Linktree's logo popup, in the app's own look. */
function OwnCardDialog({ onClose }) {
  const titleId = useId();
  const closeRef = useRef(null);
  const closing = useRef(false);
  const [leaving, setLeaving] = useState(false);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    setLeaving(true);
    window.setTimeout(onClose, 200);
  };

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
    // Close once, when the sheet mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-3 sm:p-6">
      <div
        className={`absolute inset-0 bg-[#062D1A]/55 ${leaving ? "c-pop-backdrop-out" : "c-pop-backdrop"}`}
        onClick={close}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative max-h-[calc(100dvh-1.5rem)] w-full max-w-[400px] overflow-y-auto rounded-[28px] bg-white px-5 pt-4 pb-5 text-[#141816] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.4)] ${leaving ? "c-pop-sheet-out" : "c-pop-sheet"}`}
      >
        <div className="flex items-center justify-between">
          <span className="grid size-11 place-items-center rounded-[14px] bg-[#f4f6f3]">
            <MoneyKitMark className="size-7" />
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={close}
            aria-label="Close"
            className="grid size-9 place-items-center rounded-full bg-[#f2f3f1] text-[#141816] transition active:scale-95"
          >
            <X className="size-[18px]" strokeWidth={2.25} />
          </button>
        </div>

        <h2 id={titleId} className="mt-4 text-[1.85rem] leading-[1.05] font-semibold tracking-[-0.03em]">
          Get your own business card.
        </h2>
        <p className="mt-2 text-[15px] leading-snug text-[#5e6762]">
          One link your customers tap to save your number, call you, or message you on WhatsApp.
        </p>

        <CardOffer />

        <a
          href="/get/card"
          className="mt-5 flex h-[52px] items-center justify-center rounded-full bg-[#C1F07F] text-[16px] font-semibold text-[#062D1A] transition active:scale-[0.98]"
        >
          Get your card
        </a>
        <a href="/" className="mt-3 block text-center text-[14px] font-medium text-[#5e6762]">
          Learn about MoneyKit
        </a>
      </div>
    </div>
  );
}

/** The free card, shown big enough to read. Not a sticker with initials. */
function CardOffer() {
  return (
    <div aria-hidden className="mt-4 overflow-hidden rounded-[22px] bg-[#062D1A] text-white shadow-[0_18px_40px_-28px_rgba(6,20,12,0.7)]">
      <div className="relative h-[4.5rem] bg-[linear-gradient(165deg,#1c6840_0%,#062D1A_72%)]">
        <span className="absolute top-3 left-3 grid size-7 place-items-center rounded-[8px] bg-white shadow-[0_6px_14px_rgba(0,0,0,0.18)]">
          <MoneyKitMark className="size-[18px]" />
        </span>
      </div>
      <div className="px-4 pt-3 pb-4">
        <p className="text-[10px] font-bold tracking-[0.18em] text-[#c1f07f] uppercase">Your shop</p>
        <p className="c-serif mt-1 text-[1.7rem] leading-none tracking-[-0.02em]">Your name</p>
        <p className="mt-1.5 text-[13px] text-white/55">What you do · your area</p>
        <div className="mt-3.5 flex h-10 items-center justify-center gap-2 rounded-full bg-[#c1f07f] text-[14px] font-bold text-[#062D1A]">
          <UserPlus className="size-4" strokeWidth={2.25} />
          Save contact
        </div>
      </div>
    </div>
  );
}
