import { DM_Sans, Instrument_Serif } from "next/font/google";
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

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#062D1A",
};

export default function CardLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Serif+Display:ital@0;1&family=Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,500&family=Inter+Tight:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          :root {
            --font-tpl-salon: "Cormorant Garamond", Georgia, serif;
            --font-tpl-clinic: "Manrope", system-ui, sans-serif;
            --font-tpl-firm: "Playfair Display", Georgia, serif;
            --font-tpl-cafe: "DM Serif Display", Georgia, serif;
            --font-tpl-estate: "Inter Tight", system-ui, sans-serif;
            --font-tpl-fit: "Space Grotesk", system-ui, sans-serif;
            --font-tpl-glam: "Playfair Display", Georgia, serif;
            --font-tpl-spa: "Fraunces", Georgia, serif;
            --font-tpl-boutique: "Inter Tight", system-ui, sans-serif;
            --font-tpl-jewel: "Playfair Display", Georgia, serif;
            --font-tpl-shop: "Manrope", system-ui, sans-serif;
          }
        `}</style>
      </head>
      <body className={`${sans.variable} ${serif.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
