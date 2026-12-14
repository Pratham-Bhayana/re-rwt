import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Admin | Rise With Tech",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
  manifest: "/rwt-admin.webmanifest",
  appleWebApp: { capable: true, title: "RWT Admin", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  themeColor: "#f2f2f3",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  // Same typeface as the live site (header, footer, landing pages): Geist.
  return <div className="rwt-admin">{children}</div>;
}
