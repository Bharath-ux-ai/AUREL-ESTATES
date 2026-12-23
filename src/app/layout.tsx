import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { BlueprintRails } from "@/components/layout/BlueprintRails";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const cormorant = localFont({
  src: [
    {
      path: "./fonts/cormorant-garamond-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "./fonts/cormorant-garamond-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = localFont({
  src: "./fonts/manrope-latin-wght-normal.woff2",
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AUREL ESTATES | Beyond Living. Into Architecture.",
    template: "%s | AUREL ESTATES",
  },
  description:
    "Contemporary luxury villa concepts in Coimbatore, Tamil Nadu inspired by nature, stone, timber, and quiet tropical modern architecture. Fictional demonstration experience.",
  keywords: [
    "AUREL ESTATES",
    "Luxury villas Coimbatore",
    "Tropical modern architecture India",
    "Contemporary private residences Tamil Nadu",
    "Architectural villa developer demo",
  ],
  openGraph: {
    title: "AUREL ESTATES | Beyond Living. Into Architecture.",
    description:
      "Contemporary luxury residences in Coimbatore inspired by nature, craftsmanship, and timeless architecture (Demonstration Showcase).",
    siteName: "AUREL ESTATES",
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    images: [
      {
        url: "/images/hero/hero-poster.jpg",
        width: 1408,
        height: 768,
        alt: "AUREL ESTATES contemporary tropical luxury villa architecture at dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AUREL ESTATES | Beyond Living. Into Architecture.",
    description:
      "Contemporary luxury villa concepts in Coimbatore, India (Demonstration Showcase).",
    images: ["/images/hero/hero-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "AUREL ESTATES",
    slogan: "Beyond Living. Into Architecture.",
    description:
      "Fictional demonstration luxury residential architecture studio based conceptually in Coimbatore, Tamil Nadu, India.",
    url: siteUrl,
    areaServed: {
      "@type": "City",
      name: "Coimbatore",
      containedInPlace: {
        "@type": "State",
        name: "Tamil Nadu",
      },
    },
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#151713] text-[#F2F0E9] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SmoothScroll>
          <Navbar />
          <main id="main-content" className="relative">
            <BlueprintRails />
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
