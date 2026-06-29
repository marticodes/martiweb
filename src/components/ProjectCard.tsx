import Link from "next/link";
import type { Project } from "@/data/content";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block ${isEven ? "md:mt-0" : "md:mt-24"}`}
    >
      <article className="relative overflow-hidden">
        <div
          className={`relative aspect-[4/5] bg-gradient-to-br ${project.imageGradient} transition-transform duration-700 group-hover:scale-[1.02]`}
        >
          <div className="absolute inset-0 paper-texture" />

          <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-8">
            <div className="flex items-start justify-between">
              <span className="font-mono text-xs tracking-wider text-ink/50">
                {project.season}
                {String(project.year).slice(2)}
              </span>
              <span className="font-body text-xs uppercase tracking-[0.2em] text-ink/40">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <div>
              <h3 className="font-display text-3xl font-light leading-tight text-ink md:text-4xl lg:text-5xl">
                {project.title}
              </h3>
              <p className="mt-2 font-body text-sm italic text-ink-muted">
                {project.subtitle}
              </p>
            </div>
          </div>

          <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/5" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-blush-300 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-2 font-body text-sm leading-relaxed text-ink-muted">
          {project.abstract}
        </p>

        <div className="mt-4 flex items-center gap-2">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-accent transition-all group-hover:tracking-[0.3em]">
            View Project
          </span>
          <span className="inline-block transition-transform group-hover:translate-x-2">
            →
          </span>
        </div>
      </article>
    </Link>
  );
}
