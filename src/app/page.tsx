import { CrowdHero } from "@/components/CrowdHero";
import { CurrentWorkCard } from "@/components/CurrentWorkCard";
import { PaperLink } from "@/components/PaperLink";
import { currentWork, publications } from "@/data/content";

const heading =
  "font-display text-3xl font-semibold leading-none tracking-tight text-ink md:text-4xl";

export default function HomePage() {
  return (
    <>
      <CrowdHero />

      <section id="current" className="scroll-mt-16 px-6 pb-16 pt-9 md:px-10 md:pb-20">
        <div className="mx-auto max-w-5xl">
          <h2 className={heading}>Currently working on</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {currentWork.map((work, i) => (
              <CurrentWorkCard key={work.slug} work={work} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="publications" className="scroll-mt-16 bg-blush-200 px-6 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className={heading}>Papers and chapters</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {publications.map((paper) => (
              <PaperLink key={paper.slug} paper={paper} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
