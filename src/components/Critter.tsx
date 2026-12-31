export type CritterShape = "round" | "square" | "flower" | "ghost";

export interface CritterLook {
  shape: CritterShape;
  color: string;
  /** Dark critters need light feet and a light smile. */
  dark?: boolean;
  badge?: boolean;
}

/** The homepage crowd. The one with the badge is the moderator. */
export const critterLooks: CritterLook[] = [
  { shape: "round", color: "#f08fb0" },
  { shape: "ghost", color: "#ffd968" },
  { shape: "flower", color: "#ffffff" },
  { shape: "square", color: "#2a2428", dark: true, badge: true },
  { shape: "ghost", color: "#f5b8cc" },
  { shape: "round", color: "#ffe699" },
  { shape: "square", color: "#e8769c" },
  { shape: "flower", color: "#ffcf4d" },
  { shape: "round", color: "#9c3f5c", dark: true },
];

function Body({ shape, color }: CritterLook) {
  switch (shape) {
    case "round":
      return <circle cx="50" cy="48" r="38" fill={color} />;
    case "square":
      return <rect x="13" y="12" width="74" height="74" rx="24" fill={color} />;
    case "ghost":
      return (
        <path
          d="M50 8C74 8 87 27 87 52V82Q78 92 68.5 84Q59 76 50 84Q41 92 31.5 84Q22 76 13 82V52C13 27 26 8 50 8Z"
          fill={color}
        />
      );
    case "flower":
      return (
        <g fill={color}>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const angle = (i * Math.PI) / 4;
            return (
              <circle
                key={i}
                cx={(50 + 27 * Math.cos(angle)).toFixed(2)}
                cy={(48 + 27 * Math.sin(angle)).toFixed(2)}
                r="13.5"
              />
            );
          })}
          <circle cx="50" cy="48" r="29" />
        </g>
      );
  }
}

/**
 * A small character. Its pupils follow the CSS variables --look-x and --look-y
 * (each from -1 to 1), which can be set on any parent element.
 */
export function Critter({
  look,
  className = "",
}: {
  look: CritterLook;
  className?: string;
}) {
  const line = look.dark ? "#fff0f4" : "#2a2428";
  const pupil = {
    transform:
      "translate(calc(var(--look-x, 0) * 4px), calc(var(--look-y, 0.3) * 4px))",
  };

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={`critter-body ${className}`}>
      <g stroke="#2a2428" strokeWidth="5" strokeLinecap="round">
        <path d="M38 82V95" />
        <path d="M62 82V95" />
      </g>
      <Body {...look} />
      <circle cx="37" cy="42" r="10" fill="#fff" stroke="#2a2428" strokeWidth="1.5" />
      <circle cx="63" cy="42" r="10" fill="#fff" stroke="#2a2428" strokeWidth="1.5" />
      <g fill="#2a2428">
        <circle cx="37" cy="42" r="5" style={pupil} />
        <circle cx="63" cy="42" r="5" style={pupil} />
      </g>
      <path
        d="M43 60Q50 67 57 60"
        fill="none"
        stroke={line}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {look.badge && (
        <path
          d="M73 60l3 5.8 6.4.9-4.7 4.5 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.7-4.5 6.4-.9z"
          fill="#ffd968"
        />
      )}
    </svg>
  );
}
