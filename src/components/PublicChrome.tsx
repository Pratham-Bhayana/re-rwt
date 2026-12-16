"use client";

import { usePathname } from "next/navigation";
import Footer from "@/components/Footer";
import LeadModalHost from "@/components/leads/LeadModalHost";
import Tracker from "@/components/leads/Tracker";
import QuickPopup from "@/components/QuickPopup";
import ScrollToTop from "@/components/ScrollToTop";
import WhatsAppButton from "@/components/WhatsAppButton";

function hideChrome(path: string) {
  return (
    path.startsWith("/admin") ||
    path.startsWith("/p/") ||
    path.startsWith("/i/") ||
    path.startsWith("/feedback") ||
    path.startsWith("/unsubscribe")
  );
}

export default function PublicChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  if (hideChrome(pathname)) return <>{children}</>;
  return (
    <>
      {children}
      <Footer />
      <QuickPopup />
      <WhatsAppButton />
      <ScrollToTop />
      <LeadModalHost />
      <Tracker />
    </>
  );
}
