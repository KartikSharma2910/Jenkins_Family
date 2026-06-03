const ITEMS = [
  "Discretion as Architecture",
  "Patient Capital",
  "Multi-Generational Horizon",
  "Swiss Jurisdiction",
  "Cross-Border Stewardship",
  "Conviction Over Consensus",
  "Operating Partnership",
  "Estd. MMXXV",
];

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-foreground text-background py-5 overflow-hidden border-y border-background/10">
      <div className="flex animate-marquee whitespace-nowrap">
        {loop.map((t, i) => (
          <span key={i} className="flex items-center font-mono text-[11px] uppercase tracking-[0.35em] mx-10">
            {t}
            <span className="mx-10 opacity-40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
