import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web, Software & AI Development Company in India | RWT",
    template: `%s`,
  },
  description:
    "Websites, custom software, mobile apps, AI automation, ERP and digital marketing for businesses across India. Delhi-based, one team end to end.",
  applicationName: SITE_NAME,
  icons: {
    icon: [{ url: "/logo-icon.png", type: "image/png" }],
    apple: [{ url: "/logo-icon.png", type: "image/png" }],
    shortcut: "/logo-icon.png",
  },
  openGraph: {
    title: "Web, Software & AI Development Company in India | RWT",
    description:
      "Websites, custom software, mobile apps, AI automation, ERP and digital marketing for businesses across India. Delhi-based, one team end to end.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web, Software & AI Development Company in India | RWT",
    description:
      "Websites, custom software, mobile apps, AI automation, ERP and digital marketing for businesses across India.",
    images: ["/og-default.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${plusJakarta.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {children}
        <Footer />
      </body>
    </html>
  );
}
