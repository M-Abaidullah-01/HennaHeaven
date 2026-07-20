import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hennaheaven47.com"),
  title: "Henna Heaven 47 | Professional Henna Artist in Pakistan & UAE",
  description:
    "Henna Heaven By IFRA offers professional henna artistry for bridal, event, Arabic, modern and custom designs across Pakistan and the UAE, with WhatsApp booking.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/favicon.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Henna Heaven 47 | Professional Henna Artist in Pakistan & UAE",
    description:
      "Explore the Henna Heaven 47 portfolio and book professional henna services in Pakistan and the UAE through WhatsApp.",
    url: "/",
    siteName: siteConfig.shortBrand,
    images: [
      {
        url: "/henna2.jpg",
        width: 1200,
        height: 1200,
        alt: "Detailed henna portfolio artwork by Henna Heaven 47.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Henna Heaven 47 | Professional Henna Artist in Pakistan & UAE",
    description:
      "Professional henna artistry, portfolio and WhatsApp booking for Pakistan and the UAE.",
    images: ["/henna2.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#12352c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.brand,
    alternateName: siteConfig.shortBrand,
    description: siteConfig.businessType,
    areaServed: siteConfig.regions,
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
