"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Plans", href: "/plans" },
];

function isActive(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type PillBox = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [pill, setPill] = useState<PillBox | null>(null);
  const [pillReady, setPillReady] = useState(false);

  const barRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const darkPendingRef = useRef(false);
  const darkTimerRef = useRef<number | undefined>(undefined);

  const measurePill = useCallback(() => {
    const bar = barRef.current;
    const logo = logoRef.current;
    const nav = navRef.current;
    const actions = actionsRef.current;
    if (!bar || !logo || !nav || !actions) return;

    const floating = scrolled && !menuOpen;
    const navVisible = window.getComputedStyle(nav).display !== "none";
    const barRect = bar.getBoundingClientRect();
    const logoRect = logo.getBoundingClientRect();
    const actionsRect = actions.getBoundingClientRect();

    // Mobile: no desktop nav — float a compact pill around logo + menu when scrolled
    if (!navVisible) {
      if (!floating) {
        setPill(null);
        setPillReady(false);
        return;
      }

      const padX = 8;
      const padY = 6;
      setPill({
        left: logoRect.left - barRect.left - padX,
        top: Math.min(logoRect.top, actionsRect.top) - barRect.top - padY,
        width: actionsRect.right - logoRect.left + padX * 2,
        height:
          Math.max(logoRect.bottom, actionsRect.bottom) -
          Math.min(logoRect.top, actionsRect.top) +
          padY * 2,
      });
      setPillReady(true);
      return;
    }

    const navRect = nav.getBoundingClientRect();

    if (floating) {
      const padX = 10;
      const padY = 8;
      setPill({
        left: logoRect.left - barRect.left - padX,
        top: Math.min(logoRect.top, navRect.top, actionsRect.top) - barRect.top - padY,
        width: actionsRect.right - logoRect.left + padX * 2,
        height:
          Math.max(logoRect.bottom, navRect.bottom, actionsRect.bottom) -
          Math.min(logoRect.top, navRect.top, actionsRect.top) +
          padY * 2,
      });
    } else {
      setPill({
        left: navRect.left - barRect.left,
        top: navRect.top - barRect.top,
        width: navRect.width,
        height: navRect.height,
      });
    }
    setPillReady(true);
  }, [scrolled, menuOpen]);

  const updateDarkFromSections = useCallback(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-header-section]"),
    );
    if (sections.length === 0) {
      darkPendingRef.current = false;
      window.clearTimeout(darkTimerRef.current);
      setIsDark(false);
      return;
    }

    const marker = 140;
    let activeIndex = 0;

    for (let index = 0; index < sections.length; index++) {
      const rect = sections[index].getBoundingClientRect();
      if (rect.top <= marker && rect.bottom > marker) {
        activeIndex = index;
        break;
      }
      if (rect.top > marker) {
        activeIndex = Math.max(0, index - 1);
        break;
      }
      activeIndex = index;
    }

    // Every 3rd section (1-based: 3, 6, 9…) → dark header
    const nextDark = (activeIndex + 1) % 3 === 0;
    if (darkPendingRef.current === nextDark) return;
    darkPendingRef.current = nextDark;

    window.clearTimeout(darkTimerRef.current);
    darkTimerRef.current = window.setTimeout(() => {
      setIsDark(nextDark);
    }, 90);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const close = () => setMenuOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
      updateDarkFromSections();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateDarkFromSections);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateDarkFromSections);
      window.clearTimeout(darkTimerRef.current);
    };
  }, [updateDarkFromSections]);

  useLayoutEffect(() => {
    measurePill();
    const t = window.setTimeout(measurePill, 720);
    return () => window.clearTimeout(t);
  }, [measurePill, pathname, menuOpen, isDark, scrolled]);

  useEffect(() => {
    const onResize = () => measurePill();
    window.addEventListener("resize", onResize);

    const ro = new ResizeObserver(() => measurePill());
    if (barRef.current) ro.observe(barRef.current);
    if (navRef.current) ro.observe(navRef.current);
    if (logoRef.current) ro.observe(logoRef.current);
    if (actionsRef.current) ro.observe(actionsRef.current);

    const t1 = window.setTimeout(measurePill, 80);
    const t2 = window.setTimeout(measurePill, 320);

    return () => {
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [measurePill]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`site-header pointer-events-none${scrolled && !menuOpen ? " is-scrolled" : ""}${isDark ? " is-dark" : ""}`}
    >
      <div
        ref={barRef}
        className="site-header-bar pointer-events-auto header-reveal header-reveal-1"
      >
        {pill ? (
          <div
            className={`site-header-pill${pillReady ? " is-ready" : ""}${scrolled && !menuOpen ? " is-expanded" : ""}`}
            aria-hidden="true"
            style={{
              transform: `translate3d(${pill.left}px, ${pill.top}px, 0)`,
              width: pill.width,
              height: pill.height,
            }}
          />
        ) : null}

        <Link
          ref={logoRef}
          href="/"
          className="site-header-logo shrink-0"
          onClick={closeMenu}
          aria-label="RWT — Rise with Tech"
        >
          <span className="site-logo-stack">
            <Image
              src="/logo.png"
              alt="RWT"
              width={160}
              height={52}
              priority
              className="site-logo site-logo--dark h-[38px] w-auto object-contain md:h-[42px]"
              onLoadingComplete={measurePill}
            />
            <Image
              src="/white-logo.png"
              alt=""
              width={160}
              height={52}
              priority
              aria-hidden="true"
              className="site-logo site-logo--light h-[38px] w-auto object-contain md:h-[42px]"
              onLoadingComplete={measurePill}
            />
          </span>
        </Link>

        <nav
          ref={navRef}
          className="desktop-nav site-header-nav"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`site-header-nav-link${active ? " is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div ref={actionsRef} className="site-header-actions">
          <Link href="/#contact" className="site-header-cta">
            Let&apos;s talk
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle relative z-[20] flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="mobile-menu-icon" data-open={menuOpen}>
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className="mobile-menu pointer-events-auto is-open"
          aria-hidden={false}
        >
          <button
            type="button"
            className="mobile-menu-backdrop"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <div className="mobile-menu-panel">
            <nav className="mobile-menu-nav" aria-label="Mobile navigation">
              {navLinks.map((link, index) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`mobile-menu-link${active ? " is-active" : ""}`}
                    style={{ transitionDelay: `${index * 45}ms` }}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/#contact"
              className="mobile-menu-cta"
              onClick={closeMenu}
            >
              Let&apos;s talk
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
