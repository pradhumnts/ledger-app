"use client";

import { Plus } from "lucide-react";
import { cardMonogram, cardRoleLine, initials } from "@/lib/cards";
import { StatusPill, TemplateBody } from "@/components/cards/template-parts";

function Photo({ src, alt, className }) {
  if (!src) {
    return (
      <span className={`grid place-items-center bg-black/10 text-3xl font-semibold ${className || ""}`}>
        {initials(alt)}
      </span>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt || ""} className={className} />;
}

export function SalonTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-salon">
      <div className="tpl-salon-top">
        {card.company ? <div className="tpl-salon-word">{card.company}</div> : null}
        <div className="tpl-salon-arch">
          <Photo src={card.photo} alt={card.name} className="size-full object-cover" />
        </div>
        <h1 className="tpl-salon-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function ClinicTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-clinic">
      <div className="tpl-clinic-band">
        <div className="tpl-clinic-logo">
          <span className="tpl-clinic-mark">
            <Plus className="size-4" strokeWidth={2.25} />
          </span>
          {card.company || "Clinic"}
        </div>
      </div>
      <div className="tpl-clinic-profile">
        <div className="tpl-clinic-who">
          <Photo
            src={card.photo}
            alt={card.name}
            className="size-[84px] shrink-0 rounded-[22px] object-cover"
          />
          <div>
            <h1 className="tpl-clinic-name">{card.name || card.company}</h1>
            {role ? <p className="tpl-role">{role}</p> : null}
          </div>
        </div>
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <StatusPill status={card.status} />
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function FirmTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  const mono = cardMonogram(card);
  const companyParts = (card.company || "").split(/\s+/).filter(Boolean);
  return (
    <div className="tpl tpl-firm">
      <div className="tpl-firm-top">
        <div className="tpl-firm-mono">{mono}</div>
        <div className="tpl-firm-crest">
          {companyParts[0] ? <b>{companyParts[0]}</b> : null}
          {companyParts.slice(1).join(" ") || card.company}
        </div>
      </div>
      <div className="tpl-firm-portrait">
        <div className="tpl-firm-frame" />
        <div className="tpl-firm-img">
          <Photo src={card.photo} alt={card.name} className="size-full object-cover" />
        </div>
      </div>
      <div className="tpl-firm-ident">
        <h1 className="tpl-firm-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} off={/closed/i.test(card.status || "")} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function CafeTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  const mono = cardMonogram(card);
  return (
    <div className="tpl tpl-cafe">
      <div className="tpl-cafe-cover">
        <Photo
          src={card.cover || card.photo}
          alt={card.company}
          className="size-full object-cover"
        />
      </div>
      <div className="tpl-cafe-badge">{mono.slice(0, 2)}</div>
      <div className="tpl-cafe-ident">
        <h1 className="tpl-cafe-name">{card.company || card.name}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      {card.name ? (
        <div className="tpl-cafe-owner">
          <Photo
            src={card.photo}
            alt={card.name}
            className="size-[46px] shrink-0 rounded-[15px] object-cover"
          />
          <div>
            <b>{card.name}</b>
            <small>{card.title || "Owner"}</small>
          </div>
        </div>
      ) : null}
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function EstateTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-estate">
      <div className="tpl-estate-hero">
        <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_20%]" />
        {card.company ? (
          <div className="tpl-estate-top">
            <span className="tpl-estate-firm">{card.company}</span>
          </div>
        ) : null}
      </div>
      <div className="tpl-estate-ident">
        <h1 className="tpl-estate-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function FitTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  const parts = (card.name || "").split(/\s+/).filter(Boolean);
  const first = parts[0] || card.company || "Coach";
  const rest = parts.slice(1).join(" ");
  return (
    <div className="tpl tpl-fit">
      <div className="tpl-fit-hero">
        <Photo src={card.photo} alt={card.name} className="size-full object-cover" />
        <div className="tpl-fit-top">
          <div className="tpl-fit-logo">
            <i />
            {(card.company || "Studio").toUpperCase()}
          </div>
          <StatusPill status={card.status} />
        </div>
        <div className="tpl-fit-namewrap">
          <h1 className="tpl-fit-name">
            {first}
            {rest ? (
              <>
                <br />
                <span>{rest}</span>
              </>
            ) : null}
          </h1>
          {role ? <p className="tpl-role">{role}</p> : null}
          {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function GlamTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-glam">
      <div className="tpl-glam-hero">
        <Photo
          src={card.cover || card.photo}
          alt={card.company}
          className="size-full object-cover"
        />
        <div className="tpl-glam-veil" />
        <div className="tpl-glam-top">
          <span className="tpl-glam-tag">{card.category || "Makeup"}</span>
          <StatusPill status={card.status} />
        </div>
      </div>
      <div className="tpl-glam-mirror">
        <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_20%]" />
      </div>
      <div className="tpl-glam-ident">
        <h1 className="tpl-glam-name">{card.name || card.company}</h1>
        {card.company ? <p className="tpl-glam-studio">{card.company}</p> : null}
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function SpaTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-spa">
      <div className="tpl-spa-cover">
        <Photo
          src={card.cover || card.photo}
          alt={card.company}
          className="size-full object-cover"
        />
      </div>
      <div className="tpl-spa-sheet">
        <div className="tpl-spa-avatar">
          <Photo
            src={card.photo}
            alt={card.name}
            className="size-full object-cover"
          />
        </div>
        <p className="tpl-spa-word">{card.company || "Spa"}</p>
        <h1 className="tpl-spa-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function BoutiqueTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-boutique">
      <div className="tpl-boutique-frame">
        <div className="tpl-boutique-rail">
          <span>{(card.company || "Boutique").toUpperCase()}</span>
        </div>
        <div className="tpl-boutique-photo">
          <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_15%]" />
        </div>
      </div>
      <div className="tpl-boutique-ident">
        <p className="tpl-boutique-kicker">{card.category || "Fashion"}</p>
        <h1 className="tpl-boutique-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function JewelTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  const mono = cardMonogram(card);
  return (
    <div className="tpl tpl-jewel">
      <div className="tpl-jewel-top">
        <div className="tpl-jewel-crest">
          <span>{mono.slice(0, 2)}</span>
          <b>{card.company || "Jewels"}</b>
        </div>
        <StatusPill status={card.status} />
      </div>
      <div className="tpl-jewel-stage">
        <div className="tpl-jewel-ring" />
        <div className="tpl-jewel-oval">
          <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_18%]" />
        </div>
      </div>
      <div className="tpl-jewel-ident">
        <h1 className="tpl-jewel-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function ShopTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  const mono = cardMonogram(card);
  return (
    <div className="tpl tpl-shop">
      <div className="tpl-shop-band">
        <div className="tpl-shop-badge">{mono.slice(0, 2)}</div>
        <div>
          <p className="tpl-shop-store">{card.company || "Shop"}</p>
          <p className="tpl-shop-cat">{card.category || "Local business"}</p>
        </div>
      </div>
      <div className="tpl-shop-card">
        <Photo
          src={card.photo}
          alt={card.name}
          className="size-[72px] shrink-0 rounded-[20px] object-cover"
        />
        <div>
          <h1 className="tpl-shop-name">{card.name || card.company}</h1>
          {role ? <p className="tpl-role">{role}</p> : null}
        </div>
      </div>
      <div className="tpl-shop-ident">
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function BridalTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-bridal">
      <div className="tpl-bridal-top">
        <p className="tpl-bridal-kicker">{card.company || "Bridal Studio"}</p>
        <div className="tpl-bridal-frame">
          <div className="tpl-bridal-arch">
            <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_18%]" />
          </div>
        </div>
        <h1 className="tpl-bridal-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
        <div className="tpl-status-wrap">
          <StatusPill status={card.status} />
        </div>
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function BlushTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-blush">
      <div className="tpl-blush-top">
        <div className="tpl-blush-bar">
          <span className="tpl-blush-word">{card.company || "Beauty Studio"}</span>
          <StatusPill status={card.status} />
        </div>
        <div className="tpl-blush-card">
          <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_20%]" />
        </div>
        <h1 className="tpl-blush-name">{card.name || card.company}</h1>
        {role ? <p className="tpl-role">{role}</p> : null}
        {card.headline ? <p className="tpl-headline">{card.headline}</p> : null}
      </div>
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

export function VelvetTemplate({ card, url, vcardHref }) {
  const role = cardRoleLine(card);
  return (
    <div className="tpl tpl-velvet">
      <div className="tpl-velvet-hero">
        <Photo src={card.photo} alt={card.name} className="size-full object-cover object-[center_18%]" />
        <div className="tpl-velvet-frame" />
        <div className="tpl-velvet-veil" />
        <div className="tpl-velvet-top">
          <span className="tpl-velvet-kicker">{card.company || "Atelier"}</span>
          <StatusPill status={card.status} />
        </div>
        <div className="tpl-velvet-ident">
          <h1 className="tpl-velvet-name">{card.name || card.company}</h1>
          {role ? <p className="tpl-role">{role}</p> : null}
          <span className="tpl-velvet-rule" aria-hidden />
        </div>
      </div>
      {card.headline ? <p className="tpl-headline tpl-velvet-headline">{card.headline}</p> : null}
      <TemplateBody card={card} url={url} vcardHref={vcardHref} />
    </div>
  );
}

const TEMPLATES = {
  salon: SalonTemplate,
  clinic: ClinicTemplate,
  firm: FirmTemplate,
  cafe: CafeTemplate,
  estate: EstateTemplate,
  fit: FitTemplate,
  glam: GlamTemplate,
  spa: SpaTemplate,
  bridal: BridalTemplate,
  blush: BlushTemplate,
  velvet: VelvetTemplate,
  boutique: BoutiqueTemplate,
  jewel: JewelTemplate,
  shop: ShopTemplate,
};

export function PaidCardTemplate({ theme, card, url, vcardHref }) {
  const View = TEMPLATES[theme];
  if (!View) return null;
  return (
    <div className="min-h-dvh sm:bg-[#ebe9e3] sm:py-10">
      <article className="tpl-shell">
        <View card={card} url={url} vcardHref={vcardHref} />
      </article>
    </div>
  );
}
