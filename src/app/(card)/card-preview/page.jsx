import Link from "next/link";
import { CARD_TEMPLATES } from "@/lib/card-templates";
import { listDemoTemplates } from "@/lib/card-demos";

export const metadata = {
  title: "Card template previews · MoneyKit",
  robots: { index: false, follow: false },
};

export default function CardPreviewIndex() {
  const ids = listDemoTemplates();
  return (
    <main className="min-h-dvh bg-[#ebe9e3] px-5 py-10 text-[#12140f]">
      <div className="mx-auto max-w-lg">
        <p className="text-[12px] font-semibold tracking-[0.18em] text-[#062D1A] uppercase">
          MoneyKit Cards
        </p>
        <h1 className="mt-3 text-[2rem] font-semibold tracking-[-0.03em]">
          Template previews
        </h1>
        <p className="mt-2 text-[15px] leading-snug text-[#5b5f57]">
          Demo data for each full-page template. Open one to confirm the look on
          your phone.
        </p>
        <ul className="mt-8 space-y-3">
          {ids.map((id) => {
            const meta = CARD_TEMPLATES[id];
            return (
              <li key={id}>
                <Link
                  href={`/card-preview/${id}`}
                  className="flex items-center justify-between rounded-[1.25rem] bg-white px-5 py-4 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)]"
                >
                  <span>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#8a8d84] uppercase">
                      {meta?.category || id}
                    </span>
                    <span className="mt-1 block text-[17px] font-semibold">
                      {meta?.label || id}
                    </span>
                  </span>
                  <span className="text-[13px] font-medium text-[#062D1A]">Open →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </main>
  );
}
