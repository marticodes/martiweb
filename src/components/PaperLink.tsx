import type { Publication, PublicationStatus } from "@/data/content";

const statusLabels: Record<PublicationStatus, string> = {
  published: "Published",
  "in press": "In press",
  "in submission": "In submission",
  preprint: "Preprint",
};

interface PaperLinkProps {
  paper: Publication;
}

export function PaperLink({ paper }: PaperLinkProps) {
  const venueAlreadyStatesStatus = paper.venue
    .toLowerCase()
    .includes(paper.status.replace("-", " "));
  const meta = [paper.venue, paper.year].filter(Boolean).join(" · ");

  return (
    <div className="group border-l-2 border-blush-300 pl-6 transition-colors hover:border-accent">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-xs text-accent">{meta}</span>
        {!venueAlreadyStatesStatus && (
          <span className="font-mono text-xs uppercase tracking-wider text-ink-light">
            {statusLabels[paper.status]}
          </span>
        )}
      </div>
      <h4 className="mt-1 font-display text-lg font-light leading-snug text-ink md:text-xl">
        {paper.url ? (
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            {paper.title}
          </a>
        ) : (
          paper.title
        )}
      </h4>
      <p className="mt-1 font-body text-xs text-ink-light">
        {paper.authors.join(", ")}
      </p>
      {paper.url && (
        <div className="mt-3">
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-accent"
          >
            Read paper ↗
          </a>
        </div>
      )}
    </div>
  );
}
