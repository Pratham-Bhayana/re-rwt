import type { ReactNode } from "react";

/** Section header: mono eyebrow, h2 with an optional muted tail, and a lead line. */
export default function Head({
  id,
  eyebrow,
  title,
  muted,
  lead,
  center = false,
  dark = false,
}: {
  id?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  muted?: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <div data-reveal className={center ? "mx-auto max-w-[620px] text-center" : "max-w-[620px]"}>
      {eyebrow ? <p className={`lp-mono ${dark ? "text-[#ff8a6b]" : "text-[#ff5a3c]"}`}>{eyebrow}</p> : null}
      <h2 id={id} className={`lp-h2 ${eyebrow ? "mt-3" : ""} ${dark ? "text-white" : ""}`}>
        {title}
        {muted ? (
          <>
            {" "}
            <span className={dark ? "text-white/45" : "text-[#a1a1aa]"}>{muted}</span>
          </>
        ) : null}
      </h2>
      {lead ? <p className={`lp-body mt-4 ${dark ? "text-white/55" : "text-[#71717a]"}`}>{lead}</p> : null}
    </div>
  );
}
