import Link from "next/link";
import { NewsCard } from "@/components/NewsCard";
import { siteConfig, newsItems } from "@/data/content";

export const metadata = {
  title: `About — ${siteConfig.fullName}`,
  description: `Learn more about ${siteConfig.fullName}, HCI researcher.`,
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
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

      {/* Bio & CV */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-16 md:grid-cols-12">
            {/* Portrait placeholder */}
            <div className="md:col-span-4">
              <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-blush-200 via-butter-100 to-blush-100">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="font-display text-6xl font-light text-blush-400/60">
                      {siteConfig.name.charAt(0)}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-light">
                      Your photo here
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 paper-texture" />
              </div>

              {/* CV Download */}
              <div className="mt-8 border border-blush-300 bg-white/60 p-6 backdrop-blur-sm">
                <p className="font-body text-xs uppercase tracking-[0.25em] text-accent">
                  Curriculum Vitae
                </p>
                <p className="mt-3 font-body text-sm text-ink-muted">
                  Full academic history, publications, teaching, and service.
                </p>
                <a
                  href="/cv.pdf"
                  download
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-ink px-6 py-3 font-body text-xs uppercase tracking-[0.2em] text-white transition-all hover:bg-accent"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Download CV
                </a>
                <p className="mt-3 text-center font-mono text-[10px] text-ink-light">
                  PDF · Updated June 2025
                </p>
              </div>
            </div>

            {/* Bio content */}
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

              {/* Research Areas */}
              <div className="mt-12">
                <p className="font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                  Research Areas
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

              {/* Contact & Social */}
              <div className="mt-12 border-t border-blush-200 pt-8">
                <p className="font-body text-xs uppercase tracking-[0.3em] text-ink-light">
                  Get in Touch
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

      {/* Details */}
      <section className="bg-blush-100/40 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
            Details
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
            At a glance
          </h2>

          <div className="mt-12 grid gap-px bg-blush-200 md:grid-cols-3">
            {[
              {
                label: "Education",
                items: [
                  "PhD in Human-Computer Interaction",
                  "[University Name], Expected 2026",
                  "M.S. in Design & Technology",
                  "[University Name], 2021",
                ],
              },
              {
                label: "Experience",
                items: [
                  "Visiting Researcher, MIT Media Lab",
                  "Research Assistant, [Lab Name]",
                  "Design Intern, [Company/Studio]",
                  "Teaching Assistant, Interaction Design",
                ],
              },
              {
                label: "Recognition",
                items: [
                  "Best Paper Honorable Mention, UbiComp 2024",
                  "NSF Graduate Research Fellowship",
                  "Design Week Exhibition Award",
                  "Google PhD Fellowship (Finalist)",
                ],
              },
            ].map((section) => (
              <div key={section.label} className="bg-blush-50 p-8">
                <p className="font-body text-xs uppercase tracking-[0.25em] text-accent">
                  {section.label}
                </p>
                <ul className="mt-4 space-y-3">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="font-body text-sm leading-relaxed text-ink-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-accent">
                News & Updates
              </p>
              <h2 className="mt-4 font-display text-4xl font-light text-ink md:text-5xl">
                Latest
              </h2>
            </div>
            <p className="max-w-sm font-body text-sm text-ink-muted">
              Publications, talks, awards, and everything happening in the
              research world.
            </p>
          </div>

          <div>
            {newsItems.map((item) => (
              <NewsCard key={item.date + item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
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
              href="/#research"
              className="border border-ink/20 px-8 py-3 font-body text-xs uppercase tracking-[0.2em] text-ink transition-all hover:border-accent hover:text-accent"
            >
              View Research
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
