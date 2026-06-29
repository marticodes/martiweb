import Link from "next/link";
import type { Paper } from "@/data/content";

interface PaperLinkProps {
  paper: Paper;
  projectSlug: string;
}

export function PaperLink({ paper, projectSlug }: PaperLinkProps) {
  return (
    <div className="group border-l-2 border-blush-300 pl-6 transition-colors hover:border-accent">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-xs text-accent">
          {paper.venue} {paper.year}
        </span>
      </div>
      <h4 className="mt-1 font-display text-lg font-light leading-snug text-ink md:text-xl">
        {paper.title}
      </h4>
      <p className="mt-1 font-body text-xs text-ink-light">{paper.authors}</p>
      <div className="mt-3 flex gap-4">
        <Link
          href={`/projects/${projectSlug}`}
          className="font-body text-xs uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-accent"
        >
          Read more →
        </Link>
        {paper.url && (
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs uppercase tracking-[0.15em] text-ink-muted transition-colors hover:text-accent"
          >
            Paper ↗
          </a>
        )}
      </div>
    </div>
  );
}
