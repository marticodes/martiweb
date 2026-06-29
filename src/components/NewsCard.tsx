import type { NewsItem } from "@/data/content";

const typeLabels: Record<NewsItem["type"], string> = {
  publication: "Publication",
  talk: "Talk",
  award: "Award",
  press: "Press",
  update: "Update",
};

const typeColors: Record<NewsItem["type"], string> = {
  publication: "bg-blush-200 text-accent-dark",
  talk: "bg-butter-200 text-ink-muted",
  award: "bg-butter-300 text-ink",
  press: "bg-blush-300 text-ink",
  update: "bg-blush-100 text-ink-muted",
};

interface NewsCardProps {
  item: NewsItem;
}

export function NewsCard({ item }: NewsCardProps) {
  const formattedDate = new Date(item.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="group border-b border-blush-200 py-8 transition-colors hover:bg-blush-50/50">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
        <time className="shrink-0 font-mono text-xs text-ink-light md:w-36">
          {formattedDate}
        </time>

        <div className="flex-1">
          <div className="flex items-center gap-3">
            <span
              className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${typeColors[item.type]}`}
            >
              {typeLabels[item.type]}
            </span>
          </div>

          <h3 className="mt-2 font-display text-xl font-light text-ink md:text-2xl">
            {item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h3>

          <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-ink-muted">
            {item.description}
          </p>
        </div>
      </div>
    </article>
  );
}
