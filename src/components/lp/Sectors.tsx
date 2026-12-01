import Ico from "./Ico";
import { SECTORS } from "./data";

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = reverse ? [...SECTORS].reverse() : SECTORS;
  const loop = [...items, ...items];
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <ul className="lp-marquee py-1.5" style={reverse ? { animationDirection: "reverse", animationDuration: "55s" } : undefined}>
        {loop.map((s, i) => (
          <li
            key={`${s.name}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className="flex shrink-0 items-center gap-2.5 rounded-full bg-white py-2 pr-4 pl-2 text-[13px] font-medium text-[#27272a] shadow-[0_0_0_1px_rgba(10,10,20,0.07)]"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff1ee] text-[#ff5a3c]">
              <Ico name={s.icon} className="h-3.5 w-3.5" strokeWidth={1.9} />
            </span>
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Sectors() {
  return (
    <section className="bg-[#fafaf9] pb-24 md:pb-28" aria-labelledby="sectors-heading">
      <h2 id="sectors-heading" className="lp-mono mb-7 text-center text-[#a1a1aa]">
        Built for teams across every sector
      </h2>
      <div className="space-y-2.5">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
