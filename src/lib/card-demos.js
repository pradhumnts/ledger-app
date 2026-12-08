import { normalizeCard } from "@/lib/cards";
import { CARD_TEMPLATE_IDS } from "@/lib/card-templates";

/** Cache-busted same-origin demo assets (served from /public/card-demos). */
const DEMO = "/card-demos";
const V = "v=3";
const img = (name) => `${DEMO}/${name}?${V}`;

/** Demo cards matching design-previews/business-cards.html. */
export const CARD_DEMO_DATA = {
  moneykit: normalizeCard({
    theme: "moneykit",
    name: "Pradyumn Vaishnav",
    title: "Founder",
    company: "MoneyKit",
    phone: "8740074255",
    address: "India",
    status: "Open now",
    photo: "",
  }),
  salon: normalizeCard({
    theme: "salon",
    name: "Meera Kapoor",
    title: "Owner",
    category: "Hair & Bridal",
    company: "Studio Lumière",
    headline: "Colour, cuts and bridal styling, booked by appointment.",
    bio: "A small studio for colour, cuts and bridal hair. Most of our work is by appointment, so message us before you come in.",
    phone: "9820011440",
    email: "hello@studiolumiere.in",
    website: "https://studiolumiere.in",
    address: "14th Road, Bandra West, Mumbai",
    status: "Open now · until 8 PM",
    holiday: "Closed 25 Dec for Christmas. Back 26 Dec.",
    photo: img("salon-meera.jpg"),
    socials: { instagram: "studiolumiere", facebook: "studiolumiere", youtube: "studiolumiere" },
  }),
  clinic: normalizeCard({
    theme: "clinic",
    name: "Dr. Ananya Rao",
    title: "Dermatologist",
    company: "Skin & Co. Clinic",
    category: "Dermatology",
    headline: "Skin, hair and laser consultations, by appointment.",
    bio: "Consultant dermatologist for acne, hair loss and laser. Consultations are by appointment, and the full list of treatments is on the website.",
    phone: "9845022018",
    email: "care@skinandco.in",
    website: "https://skinandco.in",
    address: "100 Ft Road, Indiranagar, Bengaluru",
    status: "Open now · until 7 PM",
    holiday: "Clinic closed 25 Dec. Back 26 Dec.",
    photo: img("clinic-ananya.jpg"),
    socials: { instagram: "skinandco", youtube: "skinandco", linkedin: "ananyarao" },
  }),
  firm: normalizeCard({
    theme: "firm",
    name: "Vikram Mehta",
    title: "Chartered Accountant",
    company: "Mehta & Associates",
    category: "Tax & advisory",
    headline: "Tax, audit and advisory for growing businesses.",
    bio: "A quiet practice for founders who want clear numbers and clear advice. Engagement letters and fees are on the website.",
    phone: "9820041177",
    email: "vikram@mehtaassociates.in",
    website: "https://mehtaassociates.in",
    address: "Nariman Point, Mumbai",
    status: "Closed · opens Mon 10 AM",
    holiday: "Office closed 25 Dec to 1 Jan. Back 2 Jan.",
    photo: img("ca-vikram.jpg"),
    monogram: "M&A",
    socials: { linkedin: "vikrammehta", x: "vikrammehta", youtube: "mehtaassociates" },
  }),
  cafe: normalizeCard({
    theme: "cafe",
    name: "Arjun Nair",
    title: "Owner",
    company: "Kaapi House",
    category: "Specialty coffee",
    headline: "Filter coffee, brunch and a quiet corner all day.",
    bio: "A neighbourhood café for filter coffee and all-day brunch. The full menu, reservations and catering are on the website.",
    phone: "9886033120",
    email: "hello@kaapihouse.in",
    website: "https://kaapihouse.in",
    address: "12th Main, Indiranagar, Bengaluru",
    status: "Open now · until 11 PM",
    holiday: "25 Dec: open 10 AM to 6 PM only.",
    photo: img("cafe-arjun.jpg"),
    cover: img("cafe-cover.jpg"),
    monogram: "Kh",
    socials: { instagram: "kaapihouse", facebook: "kaapihouse", youtube: "kaapihouse" },
  }),
  estate: normalizeCard({
    theme: "estate",
    name: "Rohan Kapoor",
    title: "Luxury residential advisor",
    company: "Kapoor Estates",
    category: "Real estate",
    headline: "Homes across Bandra, Worli and Juhu.",
    bio: "I help families buy and sell homes in south and west Mumbai. Current listings and how I work are on the website.",
    phone: "9820177890",
    email: "rohan@kapoorestates.in",
    website: "https://kapoorestates.in",
    address: "Pali Hill, Bandra West, Mumbai",
    status: "Open now · until 7 PM",
    holiday: "Office closed 25 Dec. Back 26 Dec.",
    photo: img("estate-rohan.jpg"),
    socials: { instagram: "kapoorestates", linkedin: "rohankapoor", youtube: "kapoorestates" },
  }),
  fit: normalizeCard({
    theme: "fit",
    name: "Kabir Singh",
    title: "Strength & conditioning coach",
    company: "KS Performance",
    category: "Fitness",
    headline: "Strength training for people who train seriously.",
    bio: "I coach strength in person and online. Programs, prices and how to start a trial are on the website.",
    phone: "9810055621",
    email: "train@ksperformance.in",
    website: "https://ksperformance.in",
    address: "DLF Phase 1, Gurugram",
    status: "Open · until 9 PM",
    holiday: "No sessions on 25 Dec. Back 26 Dec.",
    photo: img("fitness-kabir.jpg"),
    socials: { instagram: "ksperformance", youtube: "ksperformance", x: "ksperformance" },
  }),
};

export function demoCardForTemplate(template) {
  return CARD_DEMO_DATA[template] || null;
}

export function listDemoTemplates() {
  return CARD_TEMPLATE_IDS.filter((id) => CARD_DEMO_DATA[id]);
}
