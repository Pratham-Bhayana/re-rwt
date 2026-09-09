"use client";

import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 1023px)";

export function useStaticScrollLayout() {
  const [staticLayout, setStaticLayout] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia(MOBILE_QUERY).matches
    );
  });

  useEffect(() => {
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMedia = window.matchMedia(MOBILE_QUERY);

    const apply = () => {
      setStaticLayout(motionMedia.matches || mobileMedia.matches);
    };

    apply();
    motionMedia.addEventListener("change", apply);
    mobileMedia.addEventListener("change", apply);

    return () => {
      motionMedia.removeEventListener("change", apply);
      mobileMedia.removeEventListener("change", apply);
    };
  }, []);

  return staticLayout;
}
