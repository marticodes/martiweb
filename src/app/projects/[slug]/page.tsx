import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Marteen`,
    description: project.abstract,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  return (
    <>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${project.imageGradient}`}>
        <div className="absolute inset-0 paper-texture" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
          <Link
            href="/#research"
            className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-accent"
          >
            ← Back to Research
          </Link>

          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="flex items-center gap-4">
                <span className="font-mono text-sm text-ink/50">
                  {project.season}
                  {String(project.year).slice(2)}
                </span>
                <span className="h-px flex-1 bg-ink/10" />
              </div>

              <h1 className="mt-6 font-display text-5xl font-light leading-[0.95] text-ink md:text-7xl lg:text-8xl">
                {project.title}
              </h1>

              <p className="mt-4 font-display text-xl italic text-ink-muted md:text-2xl">
                {project.subtitle}
              </p>
            </div>

            <div className="md:col-span-4 md:flex md:flex-col md:justify-end">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/10 bg-white/40 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Overview
              </p>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="font-display text-2xl font-light leading-relaxed text-ink md:text-3xl">
                {project.tagline}
              </p>
              <p className="mt-8 font-body text-base leading-relaxed text-ink-muted md:text-lg">
                {project.overview}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Approach */}
      <section className="bg-blush-100/40 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                The Problem
              </p>
              <p className="mt-6 font-body text-base leading-relaxed text-ink-muted md:text-lg">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Our Approach
              </p>
              <p className="mt-6 font-body text-base leading-relaxed text-ink-muted md:text-lg">
                {project.approach}
              </p>
            </div>
          </div>

          {project.collaborators && (
            <div className="mt-16 border-t border-blush-200 pt-8">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                Collaborators
              </p>
              <p className="mt-3 font-body text-sm text-ink-muted">
                {project.collaborators.join(" · ")}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Findings */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Key Findings
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            What we discovered
          </h2>

          <div className="mt-12 space-y-0">
            {project.findings.map((finding, i) => (
              <div
                key={finding}
                className="group flex gap-8 border-b border-blush-200 py-8 transition-colors hover:bg-blush-50/50"
              >
                <span className="shrink-0 font-display text-4xl font-light text-blush-400 md:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="self-center font-body text-base leading-relaxed text-ink-muted md:text-lg">
                  {finding}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Methods & Impact */}
      <section className="editorial-gradient px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Methods
              </p>
              <ul className="mt-6 space-y-3">
                {project.methods.map((method) => (
                  <li
                    key={method}
                    className="flex items-center gap-3 font-body text-sm text-ink-muted"
                  >
                    <span className="text-accent">✦</span>
                    {method}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Impact
              </p>
              <p className="mt-6 font-body text-base leading-relaxed text-ink-muted md:text-lg">
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Papers */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Publications
          </p>
          <h2 className="mt-4 font-display text-3xl font-light text-ink md:text-4xl">
            Related Papers
          </h2>

          <div className="mt-10 space-y-8">
            {project.papers.map((paper) => (
              <article
                key={paper.title}
                className="border border-blush-200 bg-white/60 p-8 backdrop-blur-sm"
              >
                <span className="font-mono text-xs text-accent">
                  {paper.venue} {paper.year}
                </span>
                <h3 className="mt-2 font-display text-xl font-light text-ink md:text-2xl">
                  {paper.title}
                </h3>
                <p className="mt-2 font-body text-xs text-ink-light">
                  {paper.authors}
                </p>
                <div className="mt-4 flex gap-4">
                  {paper.url && (
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-xs uppercase tracking-[0.15em] text-accent transition-all hover:tracking-[0.25em]"
                    >
                      Read Paper ↗
                    </a>
                  )}
                  {paper.doi && (
                    <span className="font-mono text-xs text-ink-light">
                      DOI: {paper.doi}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      <section className="border-t border-blush-200 px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/#research"
            className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-accent"
          >
            ← All Projects
          </Link>
          {(() => {
            const currentIndex = projects.findIndex((p) => p.slug === slug);
            const nextProject = projects[(currentIndex + 1) % projects.length];
            return (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="text-right transition-colors hover:text-accent"
              >
                <span className="font-body text-xs uppercase tracking-[0.2em] text-ink-light">
                  Next Project
                </span>
                <p className="mt-1 font-display text-xl font-light text-ink">
                  {nextProject.title} →
                </p>
              </Link>
            );
          })()}
        </div>
      </section>
    </>
  );
}
