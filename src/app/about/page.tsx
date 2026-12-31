import Image from "next/image";
import type { ReactNode } from "react";
import { Critter, critterLooks } from "@/components/Critter";
import {
  awards,
  certificates,
  education,
  experience,
  involvement,
  publications,
  siteConfig,
  skills,
  teaching,
} from "@/data/content";

export const metadata = {
  title: `About — ${siteConfig.fullName}`,
  description: `Learn more about ${siteConfig.fullName}, ${siteConfig.title}.`,
};

/** Set in next.config.ts when the site lives in a subfolder. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const heading =
  "font-display text-3xl font-semibold leading-none tracking-tight text-ink md:text-4xl";

const stats = [
  { value: String(publications.length), label: "papers and chapters" },
  { value: "50k", label: "TikTok followers" },
  { value: String(skills.languages.length), label: "languages" },
];

const toolGroups = [
  { label: "I code with", items: [...skills.programming, ...skills.techStack] },
  { label: "I design with", items: skills.designAndTools },
];

const cardColors = [
  "bg-butter-400",
  "bg-blush-300",
  "bg-blush-400",
  "bg-butter-300",
  "bg-blush-200",
];

/** One line that opens to show the details. */
function Entry({
  title,
  place,
  period,
  children,
}: {
  title: string;
  place: string;
  period: string;
  children: ReactNode;
}) {
  return (
    <details className="group rounded-3xl bg-white open:pb-6">
      <summary className="flex cursor-pointer list-none items-center gap-4 rounded-3xl p-5 md:px-7 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-semibold leading-tight tracking-tight text-ink">
            {title}
          </h3>
          <p className="mt-1 font-body text-sm text-ink-muted">
            {place}
            <span className="block md:hidden">{period}</span>
          </p>
        </div>
        <span className="hidden shrink-0 font-body text-sm text-ink-muted md:block">{period}</span>
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush-200 font-body text-xl leading-none text-accent transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="max-w-2xl space-y-3 px-5 font-body text-sm text-ink-muted md:px-7">
        {children}
      </div>
    </details>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-[linear-gradient(160deg,var(--color-blush-300)_0%,var(--color-blush-200)_45%,var(--color-butter-300)_100%)] px-6 pb-12 pt-24 md:px-10 md:pb-14 md:pt-28">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 text-center md:flex-row md:gap-14 md:text-left">
          <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-[6px] border-white md:h-52 md:w-52">
            {/* Zoomed in on the face and the plush */}
            <Image
              src={`${basePath}/martina-graduation.jpg`}
              alt="Martina in a graduation gown at KAIST, holding up a plush mascot"
              fill
              priority
              sizes="300px"
              className="origin-[46%_52%] scale-[1.35] object-cover object-[50%_96%]"
            />
          </div>
          <div>
            <h1 className="text-balance font-display text-4xl font-bold leading-none tracking-tight text-ink md:text-5xl">
              The person behind the research
            </h1>
            <p className="mt-4 max-w-xl font-body text-base text-ink md:text-lg">
              {siteConfig.shortBio}
            </p>
            <dl className="mt-6 flex justify-center gap-7 md:justify-start md:gap-10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse justify-end">
                  <dt className="font-body text-sm leading-tight text-ink">{stat.label}</dt>
                  <dd className="font-display text-3xl font-bold leading-tight text-ink">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 md:px-10 md:py-18">
        <div className="mx-auto max-w-5xl">
          <h2 className={heading}>My path so far</h2>
          <div className="mt-8 space-y-3">
            {experience.map((item) => (
              <Entry
                key={item.slug}
                title={item.role}
                place={item.unit ?? item.organization}
                period={item.period}
              >
                {item.highlights.map((highlight) => (
                  <p key={highlight.text}>
                    {highlight.period && (
                      <span className="block font-semibold text-accent">{highlight.period}</span>
                    )}
                    {highlight.text}
                  </p>
                ))}
              </Entry>
            ))}
            {teaching.map((item) => (
              <Entry
                key={item.slug}
                title="Co-teacher"
                place={item.course}
                period={item.term}
              >
                <p>{item.description}</p>
              </Entry>
            ))}
            {education.map((item) => (
              <Entry
                key={item.slug}
                title={item.degree}
                place={item.institution.split(",")[0]}
                period={item.period}
              >
                {item.details.map((detail) => (
                  <p key={detail}>{detail}</p>
                ))}
              </Entry>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blush-200 px-6 py-14 md:px-10 md:py-18">
        <div className="mx-auto max-w-5xl">
          <h2 className={heading}>Beyond the lab</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-6">
            {involvement.map((item, i) => (
              <article
                key={item.slug}
                className={`relative overflow-hidden rounded-[2rem] p-6 pb-24 ${
                  i < 2 ? "md:col-span-3" : "md:col-span-2"
                } ${i === 4 ? "bg-white" : cardColors[i % cardColors.length]}`}
              >
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink">
                  {item.role}
                </h3>
                <p className="mt-2 font-body text-sm text-ink">{item.description}</p>
                <p className="absolute bottom-6 left-6 max-w-[60%] font-body text-sm font-semibold text-ink">
                  {item.period}
                </p>
                <Critter
                  look={critterLooks[[8, 1, 2, 6, 4][i % 5]]}
                  className="absolute -bottom-7 right-5 w-20"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 md:px-10 md:py-18">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div>
            <h2 className={heading}>What I use</h2>
            {toolGroups.map((group) => (
              <div key={group.label} className="mt-7">
                <h3 className="font-body text-sm font-semibold text-ink-muted">{group.label}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-blush-200 px-4 py-1.5 font-body text-sm font-medium text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <h3 className="mt-7 font-body text-sm font-semibold text-ink-muted">I speak</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.languages.map((language) => (
                <li
                  key={language.name}
                  className="rounded-2xl rounded-bl-sm bg-butter-400 px-4 py-1.5 font-body text-sm font-medium text-ink"
                >
                  {language.name}
                  {language.level ? `, ${language.level.toLowerCase()}` : ""}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={heading}>Awards</h2>
            <ul className="mt-7 space-y-5">
              {awards.map((award) => (
                <li key={award.title}>
                  <h3 className="font-display text-xl font-semibold leading-tight text-ink">
                    {award.title}
                  </h3>
                  <p className="mt-1 font-body text-sm text-ink-muted">{award.detail}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-9 font-body text-sm font-semibold text-ink-muted">Certificates</h3>
            <ul className="mt-3 space-y-2">
              {certificates.map((certificate) => (
                <li key={certificate.title} className="font-body text-sm text-ink">
                  <a
                    href={certificate.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-blush-400 decoration-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    {certificate.title}, {certificate.issuer} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 rounded-[2rem] bg-butter-400 px-6 py-10 text-center md:flex-row md:justify-between md:px-12 md:text-left">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Want to collaborate?
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <a
              href={`${basePath}/cv.md`}
              download
              className="font-body text-base font-semibold text-ink underline decoration-2 underline-offset-4 transition-colors hover:text-accent"
            >
              Download my CV
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="rounded-full bg-ink px-7 py-3 font-body text-base font-semibold text-white transition-colors hover:bg-accent"
            >
              Email me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
