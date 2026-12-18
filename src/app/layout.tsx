import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Open_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { BackToTop } from "@/components/layout/BackToTop";

const josefin = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
  weight: ["600", "700"],
});

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-opensans",
  display: "swap",
  weight: ["400", "600"],
});

const title = "ROTHYAWI | Reach Out to the Helpless Youth and Women Initiative, Nigeria";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: "%s | ROTHYAWI",
  },
  description: site.description,
  applicationName: "ROTHYAWI",
  keywords: [
    "ROTHYAWI",
    "Stella Odebode Initiative",
    "NGO Nigeria",
    "youth empowerment",
    "women empowerment",
    "scholarships Nigeria",
    "skills acquisition",
    "charity Nigeria",
  ],
  authors: [{ name: "ROTHYAWI" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: "ROTHYAWI",
    title,
    description: site.description,
    images: [
      {
        url: new URL(site.ogImage, site.url).toString(),
        width: 1200,
        height: 630,
        alt: "ROTHYAWI — Reach Out to the Helpless Youth and Women Initiative",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
    images: [new URL(site.ogImage, site.url).toString()],
  },
  icons: {
    icon: [
      { url: "/assets/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/assets/favicon-32.png",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  category: "nonprofit",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F5A36",
  colorScheme: "light",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: site.fullName,
  alternateName: "ROTHYAWI",
  url: site.url,
  logo: `${site.url}/assets/logo.png`,
  image: `${site.url}/assets/og-image.png`,
  description: site.description,
  slogan: "Empower. Support. Transform.",
  email: site.contact.email,
  telephone: site.contact.phone,
  parentOrganization: { "@type": "Organization", name: site.convener },
  sameAs: [site.contact.instagramUrl, ...(site.contact.facebookUrl ? [site.contact.facebookUrl] : [])],
  address: {
    "@type": "PostalAddress",
    streetAddress: "No 71, Tola-Adeniyi Bus Stop, Oke Agbara, Bodija-Ashi Road",
    addressLocality: "Ibadan",
    addressRegion: "Oyo State",
    addressCountry: "NG",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={`${josefin.variable} ${openSans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only bg-gold px-5 py-3 font-semibold text-green-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300]"
        >
          Skip to content
        </a>
        <Providers>
          <Navbar />
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
