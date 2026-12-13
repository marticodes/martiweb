import Link from "next/link";
import { NewsCard } from "@/components/NewsCard";
import {
  awards,
  certificates,
  education,
  experience,
  getSortedNews,
  involvement,
  siteConfig,
  skills,
  teaching,
} from "@/data/content";

export const metadata = {
  title: `About — ${siteConfig.fullName}`,
  description: `Learn more about ${siteConfig.fullName}, ${siteConfig.title}.`,
};

const skillGroups = [
  { label: "Programming", items: skills.programming },
  { label: "Tech stack", items: skills.techStack },
  { label: "Design and tools", items: skills.designAndTools },
];

export default function AboutPage() {
  const news = getSortedNews();

  return (
    <>
      <section className="relative overflow-hidden editorial-gradient">
        <div className="absolute inset-0 paper-texture" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pb-28 md:pt-40">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            About
          </p>
          <h1 className="mt-6 font-display text-5xl font-light leading-[0.95] text-ink md:text-7xl lg:text-8xl">
            The person behind
            <br />
            the <em className="text-accent">research</em>
          </h1>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blush-200 via-butter-100 to-blush-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-6xl font-light text-blush-400/60">
                      {siteConfig.name.charAt(0)}
                    </p>
                    <p className="mt-2 font-mono text-xs uppercase tracking-wider text-ink-light">
                      Your photo here
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 paper-texture" />
              </div>

              <div className="mt-8 border border-blush-300 bg-white/60 p-6 backdrop-blur-sm">
                <p className="font-body text-xs uppercase tracking-[0.25em] text-accent">
                  Curriculum vitae
                </p>
                <p className="mt-3 font-body text-sm text-ink-muted">
                  Education, research, teaching, and service, collected from the
                  same source as this page.
                </p>
                <a
                  href="/cv.md"
                  download
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-ink px-6 py-3 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-accent"
                >
                  Download CV
                </a>
              </div>
            </div>

            <div className="md:col-span-7 md:col-start-6">
              <h2 className="font-display text-3xl font-light text-ink md:text-4xl">
                {siteConfig.fullName}
              </h2>
              <p className="mt-2 font-body text-sm uppercase tracking-[0.15em] text-accent">
                {siteConfig.affiliation}
              </p>
              <p className="mt-1 font-body text-sm text-ink-light">
                {siteConfig.institution} · {siteConfig.location}
              </p>

              <div className="mt-10 space-y-6">
                {siteConfig.bio.split("\n\n").map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="font-body text-base leading-relaxed text-ink-muted md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-12">
                <p className="font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                  Research areas
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {siteConfig.researchAreas.map((area) => (
                    <span
                      key={area}
                      className="border border-blush-300 px-4 py-2 font-body text-xs text-ink-muted"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-12 border-t border-blush-200 pt-8">
                <p className="font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                  Get in touch
                </p>
                <div className="mt-4 flex flex-wrap gap-6">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-body text-sm text-ink-muted transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                  {Object.entries(siteConfig.social).map(([key, url]) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body text-sm capitalize text-ink-muted transition-colors hover:text-accent"
                    >
                      {key} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blush-100/40 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Education
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            Studies
          </h2>
          <div className="mt-12 space-y-10">
            {education.map((item) => (
              <article key={item.slug} className="border-t border-blush-200 pt-8">
                <div className="grid gap-4 md:grid-cols-12">
                  <p className="font-mono text-xs text-ink-light md:col-span-3">
                    {item.period}
                  </p>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-2xl font-light text-ink md:text-3xl">
                      {item.degree}
                    </h3>
                    <p className="mt-2 font-body text-sm text-ink-muted">
                      {item.institution} · {item.location}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.details.map((detail) => (
                        <li
                          key={detail}
                          className="font-body text-sm leading-relaxed text-ink-muted"
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Experience
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            Research roles
          </h2>
          <div className="mt-12 space-y-12">
            {experience.map((item) => (
              <article key={item.slug} className="border-t border-blush-200 pt-8">
                <div className="grid gap-4 md:grid-cols-12">
                  <p className="font-mono text-xs text-ink-light md:col-span-3">
                    {item.period}
                  </p>
                  <div className="md:col-span-9">
                    <h3 className="font-display text-2xl font-light text-ink md:text-3xl">
                      {item.role}
                    </h3>
                    <p className="mt-2 font-body text-sm text-ink-muted">
                      {[item.unit, item.organization, item.location]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <ul className="mt-6 space-y-4">
                      {item.highlights.map((highlight) => (
                        <li key={highlight.text}>
                          {highlight.period && (
                            <p className="font-mono text-xs uppercase tracking-wider text-accent">
                              {highlight.period}
                            </p>
                          )}
                          <p className="mt-1 font-body text-sm leading-relaxed text-ink-muted">
                            {highlight.text}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blush-100/40 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Teaching
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            Courses
          </h2>
          <div className="mt-12 space-y-8">
            {teaching.map((item) => (
              <article key={item.slug} className="border border-blush-200 bg-white/60 p-8">
                <p className="font-mono text-xs text-accent">
                  {item.institution} · {item.term}
                </p>
                <h3 className="mt-3 font-display text-2xl font-light text-ink">
                  {item.course}
                </h3>
                <p className="mt-4 font-body text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Beyond the lab
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            Involvement
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {involvement.map((item) => (
              <article key={item.slug} className="border-t border-blush-200 pt-6">
                <p className="font-mono text-xs text-ink-light">{item.period}</p>
                <h3 className="mt-2 font-display text-2xl font-light text-ink">
                  {item.role}
                </h3>
                <p className="mt-2 font-body text-sm text-ink-muted">
                  {[item.organization, item.location].filter(Boolean).join(" · ")}
                </p>
                <p className="mt-3 font-body text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-gradient px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-2">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Awards
              </p>
              <ul className="mt-8 space-y-8">
                {awards.map((award) => (
                  <li key={award.title}>
                    <h3 className="font-display text-2xl font-light text-ink">
                      {award.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                      {award.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                Certificates
              </p>
              <ul className="mt-8 space-y-8">
                {certificates.map((certificate) => (
                  <li key={certificate.title}>
                    <h3 className="font-display text-2xl font-light text-ink">
                      {certificate.title}
                    </h3>
                    <p className="mt-2 font-body text-sm text-ink-muted">
                      {certificate.issuer}
                      {certificate.credentialId
                        ? ` · ${certificate.credentialId}`
                        : ""}
                    </p>
                    {certificate.url && (
                      <a
                        href={certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block font-body text-xs uppercase tracking-[0.15em] text-accent"
                      >
                        Verify ↗
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Skills
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            Tools and languages
          </h2>
          <div className="mt-12 grid gap-px bg-blush-200 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.label} className="bg-blush-50 p-8">
                <p className="font-body text-xs uppercase tracking-[0.25em] text-accent">
                  {group.label}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border border-blush-300 px-3 py-1 font-body text-xs text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="bg-blush-50 p-8 md:col-span-2">
              <p className="font-body text-xs uppercase tracking-[0.25em] text-accent">
                Languages
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.languages.map((language) => (
                  <li
                    key={language.name}
                    className="border border-blush-300 px-3 py-1 font-body text-xs text-ink-muted"
                  >
                    {language.name}
                    {language.level ? ` · ${language.level}` : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                News & updates
              </p>
              <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
                Latest
              </h2>
            </div>
            <div>
              {news.map((item) => (
                <NewsCard key={item.date + item.title} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-blush-200 px-6 py-16 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <p className="font-display text-2xl font-light text-ink md:text-3xl">
            Want to collaborate?
          </p>
          <div className="flex gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="bg-ink px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-accent"
            >
              Email Me
            </a>
            <Link
              href="/#publications"
              className="border border-ink/20 px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-ink transition-all hover:border-accent hover:text-accent"
            >
              View Publications
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
