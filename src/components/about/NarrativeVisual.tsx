export default function NarrativeVisual() {
  return (
    <div className="about-narrative-visual mx-auto w-full max-w-[220px] lg:mx-0" aria-hidden>
      <svg viewBox="0 0 240 240" className="h-full w-full">
        <circle cx="120" cy="120" r="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.18" />
        <ellipse cx="120" cy="120" rx="88" ry="34" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <ellipse cx="120" cy="120" rx="34" ry="88" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
        <circle cx="120" cy="120" r="5" fill="currentColor" opacity="0.9" />
        {[
          [176, 96],
          [64, 132],
          [148, 168],
          [92, 72],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="var(--accent)" opacity="0.85" />
        ))}
      </svg>
      <div className="about-narrative-visual-index">01</div>
    </div>
  );
}
