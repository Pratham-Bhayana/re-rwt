import type { CSSProperties } from "react";

const STRINGS = [
  { position: "left-0", color: "#ff6149", delay: "0s", duration: "3.6s" },
  { position: "left-1/4", color: "#3b82f6", delay: "0.7s", duration: "4.1s" },
  { position: "left-1/2", color: "#10b981", delay: "1.4s", duration: "3.8s" },
  { position: "left-3/4", color: "#8b5cf6", delay: "2.1s", duration: "4.4s" },
  { position: "right-0 left-auto", color: "#f59e0b", delay: "2.8s", duration: "3.9s" },
] as const;

export default function AnimatedGridLines() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex justify-center"
      aria-hidden="true"
    >
      <div className="hero-strings relative h-full w-full max-w-[1200px]">
        {STRINGS.map((string) => (
          <div
            key={string.color}
            className={`hero-string absolute top-0 bottom-0 w-px ${string.position}`}
            style={
              {
                "--string-color": string.color,
                "--string-delay": string.delay,
                "--string-duration": string.duration,
              } as CSSProperties
            }
          >
            <span className="hero-string-rail" />
            <span className="hero-string-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
