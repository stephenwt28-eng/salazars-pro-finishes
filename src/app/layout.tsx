import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/data/site";

const siteUrl = "https://salazars-pro-finishes.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} | ${site.area}`, template: `%s | ${site.name}` },
  description: site.tagline,
  openGraph: {
    title: `${site.name} | ${site.area}`,
    description: site.tagline,
    url: siteUrl,
    siteName: site.name,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: site.name }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.area}`,
    description: site.tagline,
    images: ["/og-image.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  image: `${siteUrl}/og-image.jpg`,
  url: siteUrl,
  telephone: site.phone,
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "San Diego", addressRegion: "CA" },
  areaServed: site.area,
  priceRange: "$$",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
