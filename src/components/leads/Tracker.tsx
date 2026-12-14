"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { bindCtaTracking, track } from "./track";

export default function Tracker() {
  const pathname = usePathname();

  useEffect(() => bindCtaTracking(), []);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    track({ type: "page_view", path: pathname });
  }, [pathname]);

  return null;
}
