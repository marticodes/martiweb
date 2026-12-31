import { Critter, critterLooks } from "@/components/Critter";
import type { CurrentWork } from "@/data/content";

const tiles = [
  { background: "bg-blush-300", critter: 1 },
  { background: "bg-butter-400", critter: 6 },
  { background: "bg-blush-400", critter: 2 },
];

interface CurrentWorkCardProps {
  work: CurrentWork;
  index: number;
}

/** A bold color tile with a character peeking in. */
export function CurrentWorkCard({ work, index }: CurrentWorkCardProps) {
  const tile = tiles[index % tiles.length];
  const body = (
    <article
      className={`group relative h-full overflow-hidden rounded-3xl p-6 pr-28 ${tile.background}`}
    >
      <p className="font-body text-sm font-semibold text-ink">{work.status}</p>
      <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight tracking-tight text-ink">
        {work.title}
      </h3>
      {work.subtitle && <p className="mt-1 font-body text-sm text-ink">{work.subtitle}</p>}
      <p className="mt-2 font-body text-sm text-ink md:text-base">{work.description}</p>
      <p className="mt-4 font-body text-sm font-semibold text-ink">{work.tags.join(", ")}</p>
      <Critter
        look={critterLooks[tile.critter]}
        className="absolute -bottom-6 right-5 w-20 transition-transform duration-300 group-hover:-translate-y-4"
      />
    </article>
  );

  return work.link ? (
    <a href={work.link} target="_blank" rel="noopener noreferrer" className="block h-full">
      {body}
    </a>
  ) : (
    body
  );
}
