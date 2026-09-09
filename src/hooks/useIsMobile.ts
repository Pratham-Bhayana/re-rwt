"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 1023px)";

function subscribeMobile(callback: () => void) {
  const media = window.matchMedia(MOBILE_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getMobileSnapshot() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getMobileServerSnapshot() {
  return false;
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    getMobileSnapshot,
    getMobileServerSnapshot,
  );
}

export function useSimpleMotion() {
  const [simpleMotion, setSimpleMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia(MOBILE_QUERY).matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  useEffect(() => {
    const mobileMedia = window.matchMedia(MOBILE_QUERY);
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    const apply = () => {
      setSimpleMotion(mobileMedia.matches || motionMedia.matches);
    };

    apply();
    mobileMedia.addEventListener("change", apply);
    motionMedia.addEventListener("change", apply);

    return () => {
      mobileMedia.removeEventListener("change", apply);
      motionMedia.removeEventListener("change", apply);
    };
  }, []);

  return simpleMotion;
}
