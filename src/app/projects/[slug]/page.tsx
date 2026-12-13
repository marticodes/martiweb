import Link from "next/link";
import { notFound } from "next/navigation";
import { projectGradient } from "@/components/ProjectCard";
import { getProject, projects } from "@/data/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Martina Di Paola`,
    description: project.description[0],
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects.length > 1 ? projects[(index + 1) % projects.length] : undefined;

  return (
    <>
      <section
        className={`relative overflow-hidden bg-gradient-to-br ${projectGradient(index)}`}
      >
        <div className="absolute inset-0 paper-texture" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
          <Link
            href="/#projects"
            className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-accent"
          >
            ← Back to projects
          </Link>

          <div className="mt-12 grid gap-12 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="font-display text-5xl font-light leading-[0.95] text-ink md:text-7xl lg:text-8xl">
                {project.title}
              </h1>
              <p className="mt-4 font-display text-xl italic text-ink-muted md:text-2xl">
                {project.subtitle}
              </p>
            </div>

            <div className="md:col-span-4 md:flex md:flex-col md:justify-end">
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/10 bg-white/40 px-3 py-1 font-mono text-xs uppercase tracking-wider text-ink-muted backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Overview
              </p>
            </div>
            <div className="space-y-6 md:col-span-7 md:col-start-6">
              {project.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-body text-base leading-relaxed text-ink-muted md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
              {project.links.length > 0 && (
                <div className="flex flex-wrap gap-6 pt-4">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-xs uppercase tracking-[0.15em] text-accent transition-all hover:tracking-[0.25em]"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-blush-200 px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link
            href="/#projects"
            className="font-body text-xs uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-accent"
          >
            ← All projects
          </Link>
          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="text-right transition-colors hover:text-accent"
            >
              <span className="font-body text-xs uppercase tracking-[0.2em] text-ink-light">
                Next project
              </span>
              <p className="mt-1 font-display text-xl font-light text-ink">
                {nextProject.title} →
              </p>
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
