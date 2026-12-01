/** Custom stroke icon set. Every path has pathLength=1 so strokes can be drawn on with GSAP. */

const D: Record<string, string[]> = {
  web: [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18",
    "M3 12h18",
    "M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9",
  ],
  app: ["M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2Z", "M10.5 18.5h3"],
  ai: [
    "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z",
    "M19 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z",
  ],
  erp: [
    "M4.5 3.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z",
    "M14.5 3.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z",
    "M4.5 13.5h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1Z",
    "M14 17h6.5",
    "M17.25 13.75v6.5",
  ],
  cloud: ["M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.6 4.5 4.5 0 0 0 7 18.5Z"],
  megaphone: [
    "M3.5 10.5v3a1 1 0 0 0 1 1H7l5 3.5v-12L7 9.5H4.5a1 1 0 0 0-1 1Z",
    "M15.5 9.5a3.5 3.5 0 0 1 0 5",
    "M18 7a7 7 0 0 1 0 10",
  ],
  brand: [
    "M12 3a9 9 0 1 0 0 18c1.1 0 2-.8 2-1.9 0-1.2-.9-1.6-.9-2.6 0-.9.7-1.5 1.7-1.5H18a3 3 0 0 0 3-3C21 6.5 17 3 12 3Z",
    "M7.5 11h.01",
    "M10 7.5h.01",
    "M15 8h.01",
  ],
  shield: ["M12 3l7.5 2.8v5.7c0 4.5-3.2 7.7-7.5 9-4.3-1.3-7.5-4.5-7.5-9V5.8L12 3Z", "M9 12l2.2 2.2L15.5 10"],
  code: ["M8.5 8l-4 4 4 4", "M15.5 8l4 4-4 4", "M13.5 5.5l-3 13"],
  wallet: [
    "M4 7.5h14.5a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 17.5v-10Z",
    "M4 7.5l11-3.5v3.5",
    "M16.5 13.5h3.5",
  ],
  layers: ["M12 3l9 5-9 5-9-5 9-5Z", "M3 12.5l9 5 9-5", "M3 16.5l9 5 9-5"],
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  arrowUpRight: ["M7 17L17 7", "M8 7h9v9"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  search: ["M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14", "M20 20l-4-4"],
  pen: ["M15.5 4.5l4 4L9 19l-5 1 1-5L15.5 4.5Z", "M13.5 6.5l4 4"],
  rocket: [
    "M12 15l-3-3c.9-4 3.6-7.4 9.5-8.5C17.4 9.4 14 12.1 12 15Z",
    "M9 12l-3.5.5L4 15l4 .5",
    "M12 15l-.5 3.5L9 20l-.5-4",
    "M15 7.5h.01",
  ],
  chart: ["M4 20V10", "M10 20V4", "M16 20v-7", "M22 20H2"],
  bolt: ["M13 2.5 4.5 14H11l-1 7.5 8.5-11.5H12l1-7.5Z"],
  plus: ["M12 5v14", "M5 12h14"],
  menu: ["M4 8h16", "M4 16h16"],
  close: ["M6 6l12 12", "M18 6 6 18"],
  heart: ["M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z"],
  cart: ["M2.5 3.5h3l2.4 11.5h10.6L21 7H6.3", "M9 20.5h.01", "M18 20.5h.01"],
  cap: ["M2 9l10-5 10 5-10 5L2 9Z", "M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"],
  truck: ["M2.5 6.5h11v9h-11z", "M13.5 9.5h4l3 3v3h-7", "M6.5 18.5h.01", "M17 18.5h.01"],
  building: ["M5 21V4.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V21", "M15 9.5h3.5a1 1 0 0 1 1 1V21", "M3 21h18", "M8.5 7.5h3", "M8.5 11.5h3", "M8.5 15.5h3"],
  plane: ["M2.5 13.5l19-8-5.5 15-3.5-6.5-10-0.5Z", "M12.5 14l9-8.5"],
  users: ["M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 1 0 0 7", "M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5", "M16 4.3a3.5 3.5 0 0 1 0 6.4", "M18 14.8c2 .7 3.2 2.5 3.5 5.2"],
  store: ["M4 9.5h16l-1.2-5H5.2L4 9.5Z", "M5 9.5V20h14V9.5", "M10 20v-5h4v5"],
  hotel: ["M3 20V5", "M3 14h18v6", "M21 14v-2a3 3 0 0 0-3-3h-7v5", "M7 11.5h.01"],
  mail: ["M4.5 5.5h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z", "M3.8 6.6 12 12.5l8.2-5.9"],
  sparkle: ["M12 2v4", "M12 18v4", "M2 12h4", "M18 12h4", "M5 5l2.5 2.5", "M16.5 16.5 19 19", "M5 19l2.5-2.5", "M16.5 7.5 19 5"],
};

export type IcoName = keyof typeof D;

export function IcoPaths({ name }: { name: IcoName }) {
  return (
    <>
      {D[name].map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </>
  );
}

export default function Ico({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.6,
}: {
  name: IcoName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <IcoPaths name={name} />
    </svg>
  );
}

Ico.Paths = IcoPaths;
