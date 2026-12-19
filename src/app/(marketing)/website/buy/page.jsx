import { Suspense } from "react";
import { WebsiteBuyClient } from "@/components/website/website-buy-client";

export const metadata = {
  title: "Buy a plan",
  description: "Yearly MoneyKit plans — Basic, Standard or Premium. Pay on the web, then open the app.",
  robots: { index: true, follow: true },
};

export default function WebsiteBuyPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#f4f6f3] text-sm text-zinc-500">
          Loading…
        </div>
      }
    >
      <WebsiteBuyClient />
    </Suspense>
  );
}
