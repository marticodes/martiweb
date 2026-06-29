import Link from "next/link";
import { Marquee } from "@/components/Marquee";
import { ProjectCard } from "@/components/ProjectCard";
import { PaperLink } from "@/components/PaperLink";
import {
  siteConfig,
  projects,
  getFeaturedProjects,
} from "@/data/content";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const allPapers = projects.flatMap((p) =>
    p.papers.map((paper) => ({ paper, slug: p.slug }))
  );

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-end overflow-hidden bg-ink">
        <div className="absolute inset-0 editorial-gradient opacity-20" />
        <div className="absolute -right-20 top-1/4 h-[500px] w-[500px] rounded-full bg-blush-300/20 blur-3xl animate-float" />
        <div className="absolute -left-20 bottom-1/4 h-[400px] w-[400px] rounded-full bg-butter-300/15 blur-3xl animate-float" style={{ animationDelay: "3s" }} />

        <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-32">
          <div className="max-w-4xl">
            <p className="animate-fade-up font-body text-xs uppercase tracking-[0.35em] text-butter-300/80">
              {siteConfig.affiliation}
            </p>

            <h1 className="animate-fade-up animate-delay-100 mt-6 font-display text-6xl font-light leading-[0.95] text-white md:text-8xl lg:text-9xl">
              {siteConfig.name}
            </h1>

            <p className="animate-fade-up animate-delay-200 mt-4 font-display text-2xl font-light italic text-blush-300 md:text-3xl">
              HCI Researcher
            </p>

            <p className="animate-fade-up animate-delay-300 mt-8 max-w-xl font-body text-base leading-relaxed text-white/70 md:text-lg">
              {siteConfig.tagline}
            </p>

            <div className="animate-fade-up animate-delay-400 mt-10 flex flex-wrap gap-4">
              <Link
                href="#research"
                className="bg-butter-200 px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-ink transition-all hover:bg-butter-300"
              >
                Explore Research
              </Link>
              <Link
                href="/about"
                className="border border-white/20 px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:border-butter-300 hover:text-butter-300"
              >
                About Me
              </Link>
            </div>
          </div>

          <div className="animate-fade-up animate-delay-500 mt-20 hidden md:block">
            <p className="font-mono text-xs text-white/30">
              Scroll to discover ↓
            </p>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Research Philosophy */}
      <section className="relative px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Philosophy
              </p>
              <h2 className="mt-4 font-display text-4xl font-light leading-tight text-ink md:text-5xl">
                Where research
                <br />
                meets <em className="text-accent">runway</em>
              </h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="font-body text-lg leading-relaxed text-ink-muted md:text-xl">
                {siteConfig.bio.split("\n\n")[0]}
              </p>
              <p className="mt-6 font-body text-base leading-relaxed text-ink-light">
                {siteConfig.bio.split("\n\n")[1]}
              </p>
              <Link
                href="/about"
                className="mt-8 inline-block font-body text-xs uppercase tracking-[0.2em] text-accent transition-all hover:tracking-[0.3em]"
              >
                Full story →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="research" className="bg-blush-100/50 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Selected Work
              </p>
              <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-6xl">
                Research Projects
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm text-ink-muted">
              Each project is a collection — designed, studied, and written with
              the same care as a fashion season.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>

          {projects.filter((p) => !p.featured).length > 0 && (
            <div className="mt-20">
              <p className="mb-8 font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                More Projects
              </p>
              <div className="grid gap-8 md:grid-cols-2">
                {projects
                  .filter((p) => !p.featured)
                  .map((project, i) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={i + featured.length}
                    />
                  ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Publications */}
      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-32 md:self-start">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Publications
              </p>
              <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
                Papers &
                <br />
                Proceedings
              </h2>
              <p className="mt-4 font-body text-sm text-ink-muted">
                Each paper connects to a deeper project page with methods,
                findings, and materials.
              </p>
            </div>

            <div className="space-y-10 md:col-span-7 md:col-start-6">
              {allPapers.map(({ paper, slug }) => (
                <PaperLink key={`${slug}-${paper.title}`} paper={paper} projectSlug={slug} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="editorial-gradient px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl text-center">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Let&apos;s Connect
          </p>
          <h2 className="mt-6 font-display text-4xl font-light text-ink md:text-6xl">
            Interested in collaborating?
          </h2>
          <p className="mx-auto mt-6 max-w-lg font-body text-ink-muted">
            I&apos;m always open to conversations about embodied interaction,
            design research, and the unexpected places where fashion and HCI
            collide.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="bg-ink px-10 py-4 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-accent"
            >
              Get in Touch
            </a>
            <Link
              href="/about"
              className="border border-ink/20 px-10 py-4 font-body text-xs uppercase tracking-[0.2em] text-ink transition-all hover:border-accent hover:text-accent"
            >
              Download CV
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
