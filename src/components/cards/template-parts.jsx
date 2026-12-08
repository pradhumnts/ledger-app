"use client";

import { CalendarX, ChevronRight, Globe, Mail, MapPin, Navigation, Phone, Share2, Star, UserPlus } from "lucide-react";
import {
  cardCtaHref,
  cardCtaLabel,
  displayUrl,
  formatPhone,
  mapsHref,
  whatsappHref,
} from "@/lib/cards";
import { ShareButton } from "@/components/cards/share-button";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/sites/icons";

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
};

function external(href) {
  return /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function WhatsAppGlyph({ className = "size-[22px]" }) {
  return <WhatsAppIcon className={`${className} text-[#25D366]`} />;
}

export function StatusPill({ status, off = false }) {
  if (!status) return null;
  return (
    <span className={`tpl-status${off ? " off" : ""}`}>
      <span className="tpl-status-dot" />
      {status}
    </span>
  );
}

export function HolidayNotice({ holiday }) {
  if (!holiday) return null;
  return (
    <div className="tpl-holiday">
      <CalendarX className="size-4 shrink-0" strokeWidth={1.75} />
      <span>
        <b>Holiday notice</b> {holiday}
      </span>
    </div>
  );
}

export function QuickActions({ card }) {
  const directions = mapsHref(card);
  const items = [
    card.whatsapp && {
      key: "wa",
      href: whatsappHref(card.whatsapp),
      label: "WhatsApp",
      icon: <WhatsAppGlyph />,
    },
    card.phone && {
      key: "call",
      href: `tel:${card.phone}`,
      label: "Call",
      icon: <Phone className="size-[18px]" strokeWidth={1.75} />,
    },
    directions && {
      key: "map",
      href: directions,
      label: "Directions",
      icon: <Navigation className="size-[18px]" strokeWidth={1.75} />,
    },
    card.googleReview && {
      key: "review",
      href: card.googleReview,
      label: "Google review",
      icon: <Star className="size-[18px]" strokeWidth={1.75} />,
    },
  ].filter(Boolean);

  if (!items.length) return null;

  return (
    <nav aria-label="Quick actions" className="tpl-quick">
      {items.map((item) => (
        <a key={item.key} href={item.href} {...external(item.href)}>
          <span>{item.icon}</span>
          {item.label}
        </a>
      ))}
    </nav>
  );
}

export function ServicesCta({ card }) {
  const href = cardCtaHref(card);
  if (!href) return null;
  return (
    <a href={href} {...external(href)} className="tpl-primary">
      {cardCtaLabel(card)}
    </a>
  );
}

export function ContactRows({ card }) {
  const rows = [
    card.phone && {
      key: "phone",
      href: `tel:${card.phone}`,
      label: "Mobile",
      value: formatPhone(card.phone),
      icon: Phone,
    },
    card.email && {
      key: "email",
      href: `mailto:${card.email}`,
      label: "Email",
      value: card.email,
      icon: Mail,
    },
    card.website && {
      key: "web",
      href: card.website,
      label: "Website",
      value: displayUrl(card.website),
      icon: Globe,
    },
    card.address && {
      key: "addr",
      href: mapsHref(card) || undefined,
      label: "Address",
      value: card.address,
      icon: MapPin,
    },
  ].filter(Boolean);

  if (!rows.length) return null;

  return (
    <div>
      <div className="tpl-label">Contact</div>
      <div className="tpl-rows">
        {rows.map((row) => {
          const Icon = row.icon;
          const inner = (
            <>
              <span className="tpl-ic">
                <Icon className="size-4" strokeWidth={1.75} />
              </span>
              <span>
                <small>{row.label}</small>
                <b>{row.value}</b>
              </span>
              <ChevronRight className="tpl-go" strokeWidth={1.75} />
            </>
          );
          return row.href ? (
            <a key={row.key} href={row.href} {...external(row.href)}>
              {inner}
            </a>
          ) : (
            <div key={row.key} className="tpl-row-static">
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AboutBlock({ card }) {
  if (!card.bio) return null;
  return (
    <div>
      <div className="tpl-label">About</div>
      <p className="tpl-about">{card.bio}</p>
    </div>
  );
}

export function SocialBlock({ card }) {
  if (!card.socials?.length) return null;
  return (
    <div>
      <div className="tpl-label">Social</div>
      <div className="tpl-socials">
        {card.socials.map((social) => {
          const Icon = SOCIAL_ICONS[social.id];
          return (
            <a key={social.id} href={social.url} {...external(social.url)}>
              {Icon ? <Icon className="size-4" /> : null}
              {social.label}
            </a>
          );
        })}
      </div>
    </div>
  );
}

export function SaveBar({ url, vcardHref, title }) {
  return (
    <div className="tpl-save-bar">
      <a href={vcardHref} className="tpl-save">
        <UserPlus className="size-5" strokeWidth={2} />
        Save contact
      </a>
      {url ? (
        <ShareButton url={url} title={title} className="tpl-share" />
      ) : (
        <span className="tpl-share" aria-hidden>
          <Share2 className="size-[18px]" strokeWidth={1.75} />
        </span>
      )}
    </div>
  );
}

export function TemplateBody({ card, url, vcardHref }) {
  return (
    <>
      <div className="tpl-body">
        <HolidayNotice holiday={card.holiday} />
        <QuickActions card={card} />
        <ServicesCta card={card} />
        <ContactRows card={card} />
        <AboutBlock card={card} />
        <SocialBlock card={card} />
      </div>
      <SaveBar url={url} vcardHref={vcardHref} title={card.name} />
    </>
  );
}
