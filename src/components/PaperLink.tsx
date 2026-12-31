import type { Publication, PublicationStatus } from "@/data/content";
import { siteConfig } from "@/data/content";

const statusLabels: Record<PublicationStatus, string> = {
  published: "Published",
  "in press": "In press",
  "in submission": "In submission",
  preprint: "Preprint",
};

const avatarColors = ["bg-butter-300", "bg-blush-300", "bg-butter-400", "bg-blush-200"];

const surname = siteConfig.fullName.split(" ").slice(1).join(" ");

interface PaperLinkProps {
  paper: Publication;
}

/** A paper shown like a post: who wrote it, what it is, and a link. */
export function PaperLink({ paper }: PaperLinkProps) {
  const venueAlreadyStatesStatus = paper.venue
    .toLowerCase()
    .includes(paper.status.replace("-", " "));
  const meta = [
    paper.venue,
    paper.year,
    venueAlreadyStatesStatus ? null : statusLabels[paper.status],
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article className="flex flex-col items-start rounded-3xl bg-white p-6">
      <div className="flex flex-col gap-2">
        <div aria-hidden="true" className="flex shrink-0 -space-x-2">
          {paper.authors.map((author, i) => (
            <span
              key={author}
              className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white font-display text-sm font-semibold ${
                author.startsWith(surname)
                  ? "bg-accent text-white"
                  : `${avatarColors[i % avatarColors.length]} text-ink`
              }`}
            >
              {author.charAt(0)}
            </span>
          ))}
        </div>
        <p className="font-body text-sm text-ink-muted">
          {paper.authors.map((author, i) => (
            <span key={author}>
              {i > 0 && ", "}
              <span className={author.startsWith(surname) ? "font-bold text-ink" : ""}>
                {author}
              </span>
            </span>
          ))}
        </p>
      </div>
      <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-ink">
        {paper.title}
      </h3>
      <p className="mb-4 mt-2 font-body text-sm text-ink-muted">{meta}</p>
      {paper.url && (
        <a
          href={paper.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read paper: ${paper.title}`}
          className="mt-auto inline-block rounded-full bg-blush-200 px-5 py-2 font-body text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
        >
          Read paper ↗
        </a>
      )}
    </article>
  );
}
