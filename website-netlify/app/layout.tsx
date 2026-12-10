import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { business } from "@/lib/business";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", variable: "--font-manrope" });

const title = "Maxton Autoz and Services | Affordable Used Cars in Calgary, AB";
const description =
  "Shop affordable used cars in Calgary, Alberta with Maxton Autoz and Services Inc. Explore practical vehicle options and contact us directly for straightforward enquiries.";

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: { default: title, template: "%s | Maxton Autoz and Services" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: business.url,
    siteName: business.shortName,
    title,
    description,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "Maxton Autoz and Services logo" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/logo.png"],
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: [{ url: "/logo.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0C",
};

const autoDealer = {
  "@context": "https://schema.org",
  "@type": "AutoDealer",
  "@id": `${business.url}/#dealer`,
  name: business.name,
  url: business.url,
  telephone: "+1-825-962-6710",
  email: business.email,
  logo: `${business.url}/logo.png`,
  image: `${business.url}/logo.png`,
  currenciesAccepted: "CAD",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.city,
    addressRegion: business.region,
    postalCode: business.postalCode,
    addressCountry: "CA",
  },
  sameAs: [business.instagramUrl],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA" className={`${inter.variable} ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={autoDealer} />
      </body>
    </html>
  );
}
