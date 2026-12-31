interface Coat {
  fur: string;
  dark: string;
  face: string;
}

const ginger: Coat = { fur: "#f2a65a", dark: "#d17f35", face: "#2a2428" };
const black: Coat = { fur: "#3a3338", dark: "#2a2428", face: "#ffe699" };
const cream: Coat = { fur: "#fffaf0", dark: "#e3cdb4", face: "#2a2428" };
const grey: Coat = { fur: "#a9a3b0", dark: "#857e8e", face: "#2a2428" };

/** A cat seen from the side, walking to the right. */
function WalkingCat({ coat }: { coat: Coat }) {
  return (
    <svg viewBox="0 0 120 90" className="block w-full">
      <path
        className="cat-tail"
        d="M24 50Q4 44 12 18"
        fill="none"
        stroke={coat.dark}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <g stroke={coat.dark} strokeWidth="9" strokeLinecap="round">
        <path className="cat-leg cat-leg-back" d="M38 62V82" />
        <path className="cat-leg" d="M76 62V82" />
      </g>
      <rect x="20" y="36" width="70" height="34" rx="17" fill={coat.fur} />
      <path d="M42 37V47M54 36V48M66 37V47" stroke={coat.dark} strokeWidth="4" strokeLinecap="round" />
      <g stroke={coat.fur} strokeWidth="9" strokeLinecap="round">
        <path className="cat-leg" d="M30 62V82" />
        <path className="cat-leg cat-leg-back" d="M84 62V82" />
      </g>
      <path d="M72 24L74 4L88 14ZM112 24L111 4L97 14Z" fill={coat.dark} stroke={coat.dark} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="92" cy="30" rx="23" ry="20" fill={coat.fur} />
      <circle cx="86" cy="28" r="3.2" fill={coat.face} />
      <circle cx="103" cy="28" r="3.2" fill={coat.face} />
      <path d="M92 34H98L95 37Z" fill="#e8769c" />
      <path d="M95 37Q91 42 88 38M95 37Q99 42 102 38" fill="none" stroke={coat.face} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** A cat facing the visitor, for sitting on things. */
function SittingCat({ coat }: { coat: Coat }) {
  return (
    <svg viewBox="0 0 90 100" className="block w-full">
      <path
        className="cat-tail"
        d="M66 90Q90 88 82 60"
        fill="none"
        stroke={coat.dark}
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path d="M45 44C66 44 72 74 70 98H20C18 74 24 44 45 44Z" fill={coat.fur} />
      <path d="M38 74V98M52 74V98" stroke={coat.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 26L20 4L38 14ZM70 26L70 4L52 14Z" fill={coat.dark} stroke={coat.dark} strokeWidth="3" strokeLinejoin="round" />
      <ellipse cx="45" cy="34" rx="28" ry="23" fill={coat.fur} />
      <circle cx="35" cy="33" r="4" fill={coat.face} />
      <circle cx="55" cy="33" r="4" fill={coat.face} />
      <path d="M41.5 40H48.5L45 44Z" fill="#e8769c" />
      <path d="M45 44Q40 49 36 45M45 44Q50 49 54 45" fill="none" stroke={coat.face} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const walkers = [
  { coat: ginger, lane: "bottom-1", left: false, delay: 0.3, seconds: 8, says: "meow" },
  { coat: black, lane: "bottom-0", left: false, delay: 1.6, seconds: 8.5 },
  { coat: grey, lane: "bottom-2", left: true, delay: 2.4, seconds: 9, says: "Bami!" },
  { coat: cream, lane: "bottom-0", left: false, delay: 3.6, seconds: 8, says: "snacks?" },
  { coat: ginger, lane: "bottom-1", left: true, delay: 5, seconds: 7 },
];

/** A cat parade along the bottom of the first screen. Purely decorative. */
export function CatParade() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
      {walkers.map((cat, i) => (
        <div
          key={i}
          className={`cat-walk absolute left-0 w-16 md:w-20 ${cat.lane} ${cat.left ? "cat-walk-left" : ""}`}
          style={{ animationDuration: `${cat.seconds}s`, animationDelay: `${cat.delay}s` }}
        >
          {cat.says && (
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap rounded-xl bg-white px-2 py-0.5 font-body text-xs font-semibold text-ink shadow-[0_3px_10px_rgba(156,63,92,0.18)]">
              {cat.says}
            </span>
          )}
          <div className={cat.left ? "-scale-x-100" : ""}>
            <WalkingCat coat={cat.coat} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Sits on top of the text box. */
export function CatOnBox() {
  return (
    <div
      aria-hidden="true"
      className="animate-pop-in pointer-events-none absolute bottom-[calc(100%-4px)] left-1/2 -ml-5 w-10 origin-bottom md:left-auto md:right-6 md:ml-0 md:w-12"
    >
      <SittingCat coat={cream} />
    </div>
  );
}
