import Link from "next/link";
import { MoneyKitLogo } from "@/components/moneykit-logo";
import { installHref } from "@/components/landing/primitives";
import { APP_NAME } from "@/lib/branding";

export function WebsiteCheckoutHeader({ active = "buy" }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-forest-deep/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${APP_NAME} home`}>
          <MoneyKitLogo size={34} className="rounded-[0.7rem]" />
          <span className="text-[17px] font-semibold tracking-tight text-white">{APP_NAME}</span>
        </Link>
        <nav aria-label="Account" className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/#pricing"
            className="rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white sm:px-4"
          >
            Pricing
          </Link>
          <Link
            href="/website/buy"
            className={
              active === "buy"
                ? "hidden rounded-full bg-white/[0.08] px-3 py-2 text-sm font-medium text-white sm:inline-flex sm:px-4"
                : "hidden rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white sm:inline-flex sm:px-4"
            }
          >
            Buy a plan
          </Link>
          <Link
            href="/website/manage"
            className={
              active === "manage"
                ? "rounded-full bg-white/[0.08] px-3 py-2 text-sm font-medium text-white sm:px-4"
                : "rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white sm:px-4"
            }
          >
            Manage
          </Link>
          <a
            href={installHref("web-pricing")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-full bg-lime px-3.5 text-sm font-semibold text-forest transition-transform duration-200 hover:-translate-y-0.5 sm:px-4"
          >
            Get the app
          </a>
        </nav>
      </div>
    </header>
  );
}
