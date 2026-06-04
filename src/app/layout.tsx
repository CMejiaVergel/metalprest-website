import type { Metadata } from "next";
import { Barlow_Condensed, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import CookieBanner from "@/components/ui/CookieBanner";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MetalPrest Group | Soluciones de Ingeniería Metalmecánica | Cartagena",
  description:
    "40 años de experiencia en mecanizados CNC, intercambiadores de calor y soluciones metalmecánicas en Cartagena, Zona Franca y Barrancabermeja. Certificados ISO 9001 · 14001 · 45001.",
  keywords:
    "metalprest, mecanizados CNC cartagena, metalmecanica colombia, intercambiadores de calor, mecanizados en sitio, ingenieria industrial cartagena",
  openGraph: {
    title: "MetalPrest Group | Ingeniería Metalmecánica",
    description:
      "40 años haciendo país con soluciones de ingeniería basadas en la confiabilidad.",
    url: "https://www.metalprest.com.co",
    siteName: "MetalPrest Group",
    images: [
      {
        url: "/images/og_image_metalprest.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_CO",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://www.metalprest.com.co"),
  other: {
    "google-site-verification": "YOUR_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${barlowCondensed.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <head>
        <link rel="canonical" href="https://www.metalprest.com.co" />
        <link rel="icon" href="/logos/logo_metalprest_isotipo.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "MetalPrest Group",
              description:
                "Soluciones de ingeniería metalmecánica con 40 años de experiencia",
              url: "https://www.metalprest.com.co",
              telephone: "+576673777",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Bosque Transv. 54 N°28-100, Sector Ceballos",
                addressLocality: "Cartagena",
                addressRegion: "Bolívar",
                addressCountry: "CO",
              },
              openingHours: ["Mo-Fr 08:00-17:00", "Sa 08:00-16:30"],
              sameAs: [
                "https://www.instagram.com/metalprest/",
                "https://www.youtube.com/@metalprest2212",
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <CookieBanner />
      </body>
    </html>
  );
}
