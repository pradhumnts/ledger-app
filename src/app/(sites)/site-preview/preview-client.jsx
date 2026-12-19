"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useSearchParams } from "next/navigation";
import { RevealOnScroll } from "@/components/sites/reveal";
import { SiteRenderer } from "@/components/sites/site-renderer";
import { demoSite, isStandardPlan } from "@/lib/sites/demo-site";
import { withSiteDefaults } from "@/lib/sites/document";
import { demoGoogleReviews, demoInstagramFeed } from "@/lib/sites/demo-social";
import {
  PREVIEW_NAV,
  SERVICE_PAGE_IDS,
  isServicePageId,
  servicePages,
} from "@/lib/sites/service-pages";

/** The app sends only the pages the shop's plan shows, so the preview renders every one it gets. */
const PREVIEW_PAGES = SERVICE_PAGE_IDS.length;

function postToApp(message) {
  window.ReactNativeWebView?.postMessage(JSON.stringify(message));
}

/** Match the `leave` and `enter` page animations in sites.css. */
const LEAVE_MS = 220;
const ENTER_MS = 800;

/** Retries briefly: the app may ask to scroll before the pushed draft has rendered. */
function scrollToTarget(selector, attempt = 0) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: attempt ? "auto" : "smooth", block: "start" });
  } else if (attempt < 20) {
    setTimeout(() => scrollToTarget(selector, attempt + 1), 100);
  }
}

/** Scrolls past the stylesheet's smooth scrolling. Older WebViews reject "instant". */
function jump(scroll) {
  try {
    scroll("instant");
  } catch {
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    scroll("auto");
    root.style.scrollBehavior = "";
  }
}

/**
 * In-app live preview. The app loads `/site-preview?embed=1` in a WebView and
 * pushes the draft with `window.__mkSite.setDoc(doc)` (or a postMessage of
 * `{ type: "doc", doc }`). Without `embed`, `?template=&pack=&palette=` shows a
 * demo with sample service pages (`&pages=0` hides them, `&page=page1` opens one)
 * and sample offer banners (`&offers=0` hides them, `&offer=sunset` picks the first one's theme).
 * Demo Google reviews and MoneyKit Instagram show on the static demo only
 * (`&reviews=0` / `&instagram=0` hide them); the in-app embed still waits for the shop's own connections.
 * `&plan=basic` shows the Basic website: no offers, service pages, reviews or
 * Instagram. No `plan` (or `&plan=standard`) shows everything. The in-app
 * WebView sends `?embed=1&plan=basic|standard` for the unpaid plan toggle.
 *
 * Service pages switch in place: `#page=slug` links open one, `#home…` links go
 * back, and `__mkSite.showPage(id)` / a `scroll` to a page id opens it from the app.
 */
export function PreviewClient() {
  const params = useSearchParams();
  const embedded = params.get("embed") === "1";
  const [doc, setDoc] = useState(() => (embedded ? null : demoSite(params)));
  const [page, setPage] = useState(() => (embedded ? null : params.get("page")));
  const [phase, setPhase] = useState(null);
  const docRef = useRef(doc);
  const pageRef = useRef(page);

  useEffect(() => {
    docRef.current = doc;
    pageRef.current = page;
  });

  useEffect(() => {
    const pageIdForSlug = (slug) =>
      servicePages(withSiteDefaults(docRef.current), PREVIEW_PAGES).find(
        (item) => item.slug === slug,
      )?.id ||
      null;

    // Fades the current view out, swaps it at the top while hidden, then brings
    // the new one in, so it reads as a page load rather than a scroll.
    let switchTimer = null;
    const switchTo = (id, selector = null) => {
      clearTimeout(switchTimer);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPhase("leave");
      switchTimer = setTimeout(
        () => {
          jump((behavior) => window.scrollTo({ top: 0, behavior }));
          flushSync(() => {
            setPage(id);
            setPhase("enter");
          });
          const target = selector && document.querySelector(selector);
          if (target) jump((behavior) => target.scrollIntoView({ block: "start", behavior }));
          switchTimer = setTimeout(() => setPhase(null), ENTER_MS);
        },
        reduced ? 0 : LEAVE_MS,
      );
    };

    const showPage = (id) => {
      if (id === pageRef.current) window.scrollTo({ top: 0, behavior: "smooth" });
      else switchTo(id);
    };

    const showHome = (hash) => {
      const target = hash && hash !== "#top" ? hash : null;
      if (pageRef.current) switchTo(null, target);
      else if (target) scrollToTarget(target);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handle = (message) => {
      if (!message || typeof message !== "object") return;
      if (message.type === "doc" && message.doc && typeof message.doc === "object") {
        setDoc(message.doc);
      } else if (message.type === "scroll" && typeof message.section === "string") {
        if (isServicePageId(message.section)) {
          showPage(message.section);
        } else if (pageRef.current) {
          switchTo(null, `[data-section="${message.section}"]`);
        } else {
          scrollToTarget(`[data-section="${message.section}"]`);
        }
      } else if (message.type === "page") {
        if (typeof message.page === "string" && isServicePageId(message.page)) {
          showPage(message.page);
        } else {
          showHome("");
        }
      }
    };
    const onMessage = (event) => {
      try {
        handle(typeof event.data === "string" ? JSON.parse(event.data) : event.data);
      } catch {
        // Not ours.
      }
    };
    const onClick = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (href.startsWith(PREVIEW_NAV.pagePrefix)) {
        event.preventDefault();
        const id = pageIdForSlug(decodeURIComponent(href.slice(PREVIEW_NAV.pagePrefix.length)));
        if (id) showPage(id);
        return;
      }
      if (href.startsWith(PREVIEW_NAV.home)) {
        event.preventDefault();
        showHome(href.slice(PREVIEW_NAV.home.length));
        return;
      }
      if (href.startsWith("#")) return;
      event.preventDefault();
      postToApp({ type: "link", href: link.href });
    };

    window.__mkSite = {
      setDoc: (next) => handle({ type: "doc", doc: next }),
      scrollTo: (section) => handle({ type: "scroll", section }),
      showPage: (id) => handle({ type: "page", page: id }),
      /** True while a Standard service page is open (not the home view). */
      isOnPage: () => Boolean(pageRef.current),
      /** Leave a service page and return home (optionally to a `#section`). */
      goHome: (hash = "") => showHome(hash || ""),
    };
    // The app can hand the draft over before the page loads, saving a round trip.
    if (embedded && window.__mkInitialDoc) handle({ type: "doc", doc: window.__mkInitialDoc });
    window.addEventListener("message", onMessage);
    document.addEventListener("message", onMessage);
    document.addEventListener("click", onClick, true);
    postToApp({ type: "ready" });

    return () => {
      clearTimeout(switchTimer);
      delete window.__mkSite;
      window.removeEventListener("message", onMessage);
      document.removeEventListener("message", onMessage);
      document.removeEventListener("click", onClick, true);
    };
  }, [embedded]);

  if (!doc) return <div className="min-h-dvh bg-[#f6f1e7]" />;

  // Resolve pack defaults first so Instagram gets bridal/mehendi photos, not empty → landing fallbacks.
  // Respect `?plan=` in the embed (app Basic/Standard toggle). Without `plan`, embed still
  // shows Standard chrome and the app shapes the draft; marketing demos use plan as before.
  const planParam = params.get("plan");
  const standard = planParam
    ? isStandardPlan(params)
    : embedded || isStandardPlan(params);
  // Sample reviews/Instagram for marketing demos, and for the in-app Standard plan preview
  // so unpaid shops can see what Standard adds before they connect Google/Instagram.
  const showDemoSocial = standard && (!embedded || planParam === "standard");
  const resolved = showDemoSocial ? withSiteDefaults(doc) : doc;
  const reviews =
    showDemoSocial && params.get("reviews") !== "0" ? demoGoogleReviews() : null;
  const instagram =
    showDemoSocial && params.get("instagram") !== "0" ? demoInstagramFeed(resolved) : null;

  return (
    <>
      <div className="s-page" data-phase={phase || undefined}>
        <SiteRenderer
          doc={doc}
          withPages={standard}
          pageCount={PREVIEW_PAGES}
          withOffers={standard}
          page={standard ? page : null}
          reviews={reviews}
          instagram={instagram}
        />
      </div>
      {/* Only the static demo: the app swaps sections in later, which the one-time observer would miss.
          Keyed by page so switching pages scans the new view. */}
      {embedded ? null : <RevealOnScroll key={page || "home"} />}
    </>
  );
}
