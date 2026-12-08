import {
  Cormorant_Garamond,
  DM_Sans,
  DM_Serif_Display,
  Instrument_Serif,
  Inter_Tight,
  Manrope,
  Playfair_Display,
  Space_Grotesk,
} from "next/font/google";
import "./card.css";

const sans = DM_Sans({
  variable: "--font-card-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const serif = Instrument_Serif({
  variable: "--font-card-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const salon = Cormorant_Garamond({
  variable: "--font-tpl-salon",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const clinic = Manrope({
  variable: "--font-tpl-clinic",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const firm = Playfair_Display({
  variable: "--font-tpl-firm",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const cafe = DM_Serif_Display({
  variable: "--font-tpl-cafe",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const estate = Inter_Tight({
  variable: "--font-tpl-estate",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fit = Space_Grotesk({
  variable: "--font-tpl-fit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#062D1A",
};

export default function CardLayout({ children }) {
  const fonts = [
    sans.variable,
    serif.variable,
    salon.variable,
    clinic.variable,
    firm.variable,
    cafe.variable,
    estate.variable,
    fit.variable,
  ].join(" ");

  return (
    <html lang="en">
      <body className={`${fonts} font-sans antialiased`}>{children}</body>
    </html>
  );
}
