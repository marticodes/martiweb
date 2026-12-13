import Link from "next/link";
import { CurrentWorkCard } from "@/components/CurrentWorkCard";
import { PaperLink } from "@/components/PaperLink";
import {
  currentWork,
  getSortedNews,
  publications,
  siteConfig,
} from "@/data/content";

const typeLabels = {
  publication: "Publication",
  talk: "Talk",
  award: "Award",
  press: "Press",
  update: "Update",
} as const;

export default function HomePage() {
  // The first two bio paragraphs fit above the fold; the rest lives on /about.
  const paragraphs = siteConfig.bio.split("\n\n").slice(0, 2);
  const news = getSortedNews().slice(0, 3);

  return (
    <>
      {/* Hero: the about-me information, visible without scrolling */}
      <section className="relative overflow-hidden editorial-gradient">
        <div className="absolute inset-0 paper-texture" />
        <div className="absolute -right-32 top-10 h-[480px] w-[480px] rounded-full bg-blush-300/30 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-butter-300/30 blur-3xl" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-7xl items-center px-6 pb-10 pt-24 md:px-10 md:pt-28">
          <div className="grid w-full items-center gap-10 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-3">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[240px] overflow-hidden bg-gradient-to-br from-blush-200 via-butter-100 to-blush-100 shadow-[0_30px_60px_-30px_rgba(168,95,116,0.45)] md:max-w-none">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-8xl font-light text-blush-400/60">
                      {siteConfig.name.charAt(0)}
                    </p>
                    <p className="mt-2 font-body text-xs uppercase tracking-[0.2em] text-ink-light">
                      Your photo here
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 paper-texture" />
              </div>
            </div>

            <div className="md:col-span-9">
              <p className="animate-fade-up font-body text-sm uppercase tracking-[0.3em] text-accent">
                {siteConfig.affiliation}
              </p>
              <h1 className="animate-fade-up animate-delay-100 mt-6 font-display text-6xl font-light leading-[0.95] text-ink md:text-7xl">
                {siteConfig.fullName}
              </h1>
              <p className="animate-fade-up animate-delay-200 mt-3 font-body text-base text-ink-light md:text-lg">
                {siteConfig.institution} · {siteConfig.location}
              </p>

              <div className="animate-fade-up animate-delay-300 mt-6 space-y-4">
                {paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="font-body text-lg leading-relaxed text-ink-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="animate-fade-up animate-delay-400 mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="bg-ink px-8 py-4 font-body text-sm uppercase tracking-[0.2em] text-white transition-all hover:bg-accent"
                >
                  More about me
                </Link>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="border border-ink/25 px-8 py-4 font-body text-sm uppercase tracking-[0.2em] text-ink transition-all hover:border-accent hover:text-accent"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      {news.length > 0 && (
        <section id="news" className="px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-body text-sm uppercase tracking-[0.3em] text-accent">
                  News
                </p>
                <h2 className="mt-4 font-display text-5xl font-light leading-tight text-ink md:text-6xl">
                  Coming <em className="text-accent">up</em>
                </h2>
                <p className="mt-5 max-w-xs font-body text-base leading-relaxed text-ink-muted md:text-lg">
                  Talks, submissions and other things on the horizon.
                </p>
              </div>

              <div className="md:col-span-8">
                {news.map((item) => {
                  const date = new Date(item.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  });
                  const title = item.link ? (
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
                  );
                  return (
                    <article
                      key={item.date + item.title}
                      className="grid gap-3 border-t border-blush-300/70 py-8 first:border-t-0 first:pt-0 md:grid-cols-[9rem_1fr] md:gap-8"
                    >
                      <div>
                        <time className="font-mono text-sm text-ink-light">{date}</time>
                        <p className="mt-2 font-body text-xs uppercase tracking-[0.2em] text-accent">
                          {typeLabels[item.type]}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-display text-3xl font-light leading-snug text-ink md:text-4xl">
                          {title}
                        </h3>
                        <p className="mt-3 max-w-2xl font-body text-base leading-relaxed text-ink-muted md:text-lg">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Currently working on */}
      <section id="current" className="bg-blush-100/50 px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent">
                Right now
              </p>
              <h2 className="mt-4 font-display text-5xl font-light text-ink md:text-7xl">
                Currently working on
              </h2>
            </div>
            <p className="max-w-sm font-body text-base leading-relaxed text-ink-muted md:text-lg">
              Research and projects that are on my desk at the moment.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {currentWork.map((work, i) => (
              <CurrentWorkCard key={work.slug} work={work} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4 md:sticky md:top-32 md:self-start">
              <p className="font-body text-sm uppercase tracking-[0.3em] text-accent">
                Publications
              </p>
              <h2 className="mt-4 font-display text-5xl font-light text-ink md:text-6xl">
                Papers &
                <br />
                chapters
              </h2>
              <p className="mt-5 font-body text-base leading-relaxed text-ink-muted md:text-lg">
              </p>
            </div>

            <div className="space-y-12 md:col-span-7 md:col-start-6">
              {publications.map((paper) => (
                <PaperLink key={paper.slug} paper={paper} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
