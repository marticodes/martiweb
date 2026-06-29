import { siteConfig } from "@/data/content";

export function Marquee() {
  const items = [
    ...siteConfig.researchAreas,
    "Human Experience",
    "Design Research",
    "Embodied Interaction",
  ];

  const repeated = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-blush-200 bg-butter-100/50 py-4">
      <div className="animate-marquee flex whitespace-nowrap">
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-8 font-body text-xs uppercase tracking-[0.3em] text-ink-muted"
          >
            {item}
            <span className="mx-8 text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
