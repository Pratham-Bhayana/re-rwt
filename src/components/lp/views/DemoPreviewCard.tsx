"use client";

import { useEffect, useRef } from "react";
import { getGsapAsync } from "../gsap";

/** Product UI tones — cool SaaS palette (no agency orange). */
type Tone = "light" | "dark" | "soft";

/**
 * Product-demo card: camera pan/zoom + fake cursor clicks + UI state changes.
 */
export default function DemoPreviewCard({
  label,
  title,
  tone = "light",
  delay = 0,
}: {
  label: string;
  title: string;
  tone?: Tone | "coral";
  delay?: number;
}) {
  const resolved: Tone = tone === "coral" ? "soft" : tone;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert: (() => void) | undefined;

    getGsapAsync().then(({ gsap }) => {
      if (cancelled) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const camera = el.querySelector<HTMLElement>("[data-demo-camera]");
      const stage = el.querySelector<HTMLElement>("[data-demo-stage]");
      const cursor = el.querySelector<HTMLElement>("[data-demo-cursor]");
      const ripple = el.querySelector<HTMLElement>("[data-demo-ripple]");
      const cta = el.querySelector<HTMLElement>("[data-demo-cta]");
      const tiles = gsap.utils.toArray<HTMLElement>(el.querySelectorAll("[data-demo-tile]"));
      const glare = el.querySelector<HTMLElement>("[data-demo-glare]");

      if (!camera || !stage || !cursor || !ripple || !cta) return;

      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        gsap.to(stage, {
          rotateX: (0.5 - py) * 8,
          rotateY: (px - 0.5) * 10,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
        if (glare) {
          gsap.to(glare, {
            opacity: 0.35,
            duration: 0.35,
            overwrite: "auto",
          });
        }
      };
      const onLeave = () => {
        gsap.to(stage, { rotateX: 0, rotateY: 0, duration: 0.5, ease: "power3.out" });
        if (glare) gsap.to(glare, { opacity: 0, duration: 0.4 });
      };

      const centerOf = (node: HTMLElement) => {
        const cr = camera.getBoundingClientRect();
        const nr = node.getBoundingClientRect();
        return {
          x: nr.left - cr.left + nr.width / 2,
          y: nr.top - cr.top + nr.height / 2,
        };
      };

      const ctx = gsap.context(() => {
        gsap.set(cursor, { x: 24, y: 28, autoAlpha: 0, scale: 1 });
        gsap.set(ripple, { scale: 0.2, autoAlpha: 0 });
        gsap.set(tiles, { y: 0, autoAlpha: 1, scale: 1, rotation: 0 });
        gsap.set(camera, { scale: 1, x: 0, y: 0, transformOrigin: "50% 50%" });

        const ctaPt = centerOf(cta);
        const tile1 = tiles[1] ? centerOf(tiles[1]) : { x: 118, y: 118 };
        const tile2 = tiles[2] ? centerOf(tiles[2]) : { x: 168, y: 118 };
        gsap.set(tiles, { y: 10, autoAlpha: 0.35, scale: 0.96 });

        const ring = resolved === "light" ? "0 0 0 2px #18181b" : "0 0 0 2px #fff";

        const clickAt = (tl: { set: Function; to: Function }, x: number, y: number, label: string) => {
          tl.set(ripple, { x, y, scale: 0.2, autoAlpha: 0.55 }, label)
            .to(cursor, { scale: 0.88, duration: 0.08, ease: "power2.out" }, label)
            .to(ripple, { scale: 3.2, autoAlpha: 0, duration: 0.5, ease: "power2.out" }, label)
            .to(cursor, { scale: 1, duration: 0.16, ease: "back.out(2.2)" }, `${label}+=0.09`);
        };

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.85,
          defaults: { ease: "power3.out" },
          delay,
        });

        tl.to(cursor, { autoAlpha: 1, duration: 0.25 }, 0)
          .to(cursor, { x: ctaPt.x - 4, y: ctaPt.y - 2, duration: 0.75, ease: "power2.out" }, 0.1)
          .to(camera, { scale: 1.2, x: -14, y: -10, duration: 0.7, ease: "expo.out" }, 0.12);

        clickAt(tl, ctaPt.x, ctaPt.y, "ctaClick");
        tl.to(cta, { scale: 0.94, duration: 0.1, yoyo: true, repeat: 1, ease: "power2.inOut" }, "ctaClick");

        tl.to(
          tiles,
          {
            y: 0,
            autoAlpha: 1,
            scale: 1,
            rotation: (i: number) => [-1.6, 1.2, -0.8][i % 3],
            stagger: 0.08,
            duration: 0.45,
          },
          "ctaClick+=0.18",
        );

        tl.to(camera, { x: 8, y: 16, duration: 0.55, ease: "sine.inOut" }, "panTile").to(
          cursor,
          { x: tile1.x - 4, y: tile1.y - 2, duration: 0.55, ease: "sine.inOut" },
          "panTile",
        );
        clickAt(tl, tile1.x, tile1.y, "tileClick");
        if (tiles[1]) tl.to(tiles[1], { boxShadow: ring, duration: 0.2 }, "tileClick");

        tl.to(camera, { x: 26, y: 6, duration: 0.5, ease: "sine.inOut" }, "panTile2").to(
          cursor,
          { x: tile2.x - 4, y: tile2.y - 2, duration: 0.5, ease: "sine.inOut" },
          "panTile2",
        );
        clickAt(tl, tile2.x, tile2.y, "tileClick2");
        if (tiles[2]) tl.to(tiles[2], { boxShadow: ring, duration: 0.2 }, "tileClick2");

        tl.to(camera, { scale: 1, x: 0, y: 0, duration: 0.55, ease: "sine.inOut" }, "reset")
          .to(cursor, { x: 36, y: 36, duration: 0.55, ease: "sine.inOut" }, "reset")
          .to(tiles, { boxShadow: "none", duration: 0.25 }, "reset")
          .to(cursor, { autoAlpha: 0, duration: 0.2 }, "reset+=0.35")
          .set(tiles, { autoAlpha: 0.35, y: 10, scale: 0.96, rotation: 0 });
      }, el);

      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);

      revert = () => {
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
        ctx.revert();
      };
    });

    return () => {
      cancelled = true;
      revert?.();
    };
  }, [delay, resolved]);

  const shell =
    resolved === "dark"
      ? "bg-[#111113] text-white"
      : resolved === "soft"
        ? "bg-[linear-gradient(160deg,#eef0f4_0%,#e4e7ee_55%,#dfe3ea_100%)] text-[#0a0a0c]"
        : "bg-white text-[#0a0a0c]";
  const bar = resolved === "dark" ? "bg-white/18" : "bg-[#d4d4d8]";
  const tile = resolved === "dark" ? "bg-white/12" : "bg-[#ececf0]";
  const cta =
    resolved === "dark"
      ? "bg-white text-[#0a0a0c]"
      : "bg-[#18181b] text-white";
  const glow =
    resolved === "dark"
      ? "bg-white/10"
      : "bg-[#a1a1aa]/25";

  return (
    <div
      ref={root}
      data-saas-card
      className="overflow-hidden rounded-[22px] bg-[#f4f4f5] shadow-[0_20px_50px_-28px_rgba(10,10,20,0.28)] ring-1 ring-black/[0.06]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0a0a0c] ring-1 ring-black/[0.06]">
          {label}
        </span>
        <span className="text-[11px] font-medium text-[#71717a]">Live demo</span>
      </div>

      <div
        data-demo-stage
        className="relative mx-3 mb-3 aspect-[16/10] overflow-hidden rounded-[16px] [perspective:900px]"
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          data-demo-camera
          className={`absolute inset-0 overflow-hidden rounded-[16px] ${shell}`}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className={`absolute -right-8 -top-10 h-32 w-32 rounded-full ${glow} blur-2xl`} />
          <div
            data-demo-glare
            className="pointer-events-none absolute inset-0 opacity-0"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(255,255,255,0.4), transparent 45%)",
            }}
          />

          <div className={`absolute inset-x-5 top-5 h-2.5 rounded-full ${bar}`} />
          <div className={`absolute inset-x-5 top-11 h-2 w-[55%] rounded-full ${bar} opacity-70`} />
          <p className="absolute inset-x-5 top-[34%] text-[13px] font-semibold tracking-[-0.03em]">{title}</p>

          <button
            type="button"
            data-demo-cta
            tabIndex={-1}
            className={`absolute top-[48%] left-5 h-8 rounded-full px-3 text-[10px] font-bold ${cta}`}
            aria-hidden
          >
            Book demo
          </button>

          <div className="absolute inset-x-5 bottom-5 grid grid-cols-3 gap-2">
            <span data-demo-tile className={`h-12 rounded-xl ${tile}`} />
            <span data-demo-tile className={`h-12 rounded-xl ${tile}`} />
            <span data-demo-tile className={`h-12 rounded-xl ${tile}`} />
          </div>

          <div data-demo-cursor className="pointer-events-none absolute top-0 left-0 z-20" aria-hidden>
            <svg width="18" height="22" viewBox="0 0 18 22" fill="none">
              <path
                d="M1 1L1 17L5.2 13.5L8.2 20.2L10.4 19.3L7.4 12.7H13.5L1 1Z"
                fill="#0a0a0c"
                stroke="#fff"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div
            data-demo-ripple
            className="pointer-events-none absolute top-0 left-0 z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-zinc-900/40"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
