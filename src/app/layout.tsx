import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import PublicChrome from "@/components/PublicChrome";
import JsonLd from "@/components/seo/JsonLd";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/seo/schema";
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
    default: "Web Development Company in Delhi | Software & AI | RWT",
    template: `%s`,
  },
  description:
    "Web development company in Delhi for websites, custom software, mobile apps, AI automation, ERP and SEO. Serving Delhi NCR and businesses across India.",
  applicationName: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Web Development Company in Delhi | Software & AI | RWT",
    description:
      "Web development company in Delhi for websites, custom software, mobile apps, AI automation, ERP and SEO. Serving Delhi NCR and businesses across India.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Company in Delhi | Software & AI | RWT",
    description:
      "Web development company in Delhi for websites, custom software, mobile apps, AI automation, ERP and SEO. Serving Delhi NCR and businesses across India.",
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
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${plusJakarta.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full">
        <JsonLd data={[organizationSchema(), localBusinessSchema(), websiteSchema()]} />
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
