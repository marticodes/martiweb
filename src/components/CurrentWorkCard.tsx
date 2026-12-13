import type { CurrentWork } from "@/data/content";

const gradients = [
  "from-blush-200 via-butter-100 to-white",
  "from-butter-200 via-blush-100 to-white",
  "from-blush-100 via-butter-200 to-blush-50",
];

interface CurrentWorkCardProps {
  work: CurrentWork;
  index: number;
}

/** Same gradient-tile look as the old project cards, for work in progress. */
export function CurrentWorkCard({ work, index }: CurrentWorkCardProps) {
  const body = (
    <article className="group relative">
      <div
        className={`relative aspect-[4/3] overflow-hidden bg-gradient-to-br ${gradients[index % gradients.length]} transition-transform duration-700 group-hover:scale-[1.015]`}
      >
        <div className="absolute inset-0 paper-texture" />
        <div className="absolute inset-0 flex flex-col justify-between p-7 md:p-8">
          <div className="flex items-start justify-between">
            <span className="font-mono text-sm tracking-wider text-ink/55">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="border border-ink/20 bg-white/50 px-3 py-1 font-body text-xs uppercase tracking-[0.18em] text-ink-muted backdrop-blur-sm">
              {work.status}
            </span>
          </div>
          <div>
            <h3 className="font-display text-4xl font-light leading-[1.05] text-ink md:text-5xl">
              {work.title}
            </h3>
            <p className="mt-2 font-display text-xl italic text-ink-muted">
              {work.subtitle}
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/5" />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {work.tags.map((tag) => (
          <span
            key={tag}
            className="border border-blush-300 px-3 py-1 font-body text-xs uppercase tracking-[0.12em] text-ink-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-4 font-body text-base leading-relaxed text-ink-muted md:text-lg">
        {work.description}
      </p>
    </article>
  );

  return work.link ? (
    <a href={work.link} target="_blank" rel="noopener noreferrer" className="block">
      {body}
    </a>
  ) : (
    body
  );
}
