import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Intro } from "@/components/layout/Intro";
import { BackToTop } from "@/components/layout/BackToTop";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
  weight: ["400", "500", "600"],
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
        alt: "ROTHYAWI — Empower, Support, Transform",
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
    <html lang="en-NG" className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only rounded-full bg-gold px-5 py-3 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300]"
        >
          Skip to content
        </a>
        <Providers>
          <ScrollProgress />
          <Intro />
          <Navbar />
          {children}
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
