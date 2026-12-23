/**
 * Prices shown on the moneykitapp.com landing page. They mirror the yearly
 * website plans sold in the app stores and on the web via Razorpay.
 */
export const FREE_FEATURES = [
  "Bills, customers and dues",
  "UPI payment QR for any UPI app",
  "Share bills on WhatsApp, SMS or PDF",
  "Free digital business card with link & QR",
  "Daily reminders for unshared bills and old dues",
  "Type by speaking, in English or Hindi",
  "English, हिन्दी and Hinglish",
  "2 bill designs included",
];

export const WEBSITE_PLANS = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Show your business on the internet.",
    yearly: 1499,
    features: [
      "Your own website link to share anywhere",
      "2 designs, 4 colour themes each",
      "About, services and prices",
      "Photo gallery of up to 12 photos",
      "WhatsApp, call and directions buttons",
      "Instagram, Facebook and YouTube links",
      "Edit anytime from the app",
    ],
  },
  {
    id: "standard",
    name: "Standard",
    tagline: "Service pages, offers and Google reviews.",
    yearly: 2499,
    lead: "Everything in Basic, plus",
    features: [
      "A page of its own for your top service",
      "Up to 3 offer banners that hide when they end",
      "Your Google rating and reviews on your site",
      "A “Rate us on Google” link in every bill",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Custom domain, business card and more.",
    yearly: 4999,
    featured: true,
    lead: "Everything in Standard, plus",
    features: [
      "Up to 8 individual service pages",
      "Free custom domain for your website",
      "All 14 designer digital business card themes",
      "Priority support when you need help",
    ],
  },
];

export function formatRupees(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}
