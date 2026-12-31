const hair = "#4a2f27";
const skin = "#f4cdb4";
const ink = "#2a2428";
const coat = "#2b252b";
const coatEdge = "#5d525b";
const fur = "#7a4c39";
const furLight = "#a8735c";
const red = "#dc3148";
const redDark = "#a81f35";

/** The fluffy collar: [x, y, radius] of each tuft. */
const collar = [
  [57, 150, 9],
  [63, 160, 10],
  [71, 168, 11],
  [81, 176, 11],
  [92, 182, 10],
  [100, 184, 9],
  [143, 150, 9],
  [137, 160, 10],
  [129, 168, 11],
  [119, 176, 11],
  [108, 182, 10],
  [70, 149, 12],
  [80, 159, 12],
  [90, 170, 11],
  [130, 149, 12],
  [120, 159, 12],
  [110, 170, 11],
];

/**
 * Cartoon Martina, in a black belted coat with a fluffy collar. Like the
 * critters, the pupils follow the CSS variables --look-x and --look-y.
 * The raised arm waves on load and on hover.
 */
export function MiniMe({ className = "" }: { className?: string }) {
  const pupil = {
    transform:
      "translate(calc(var(--look-x, 0) * 2.5px), calc(var(--look-y, 0.2) * 2.5px))",
  };

  return (
    <svg viewBox="0 0 200 260" aria-hidden="true" className={`mini-me ${className}`}>
      {/* Hair behind */}
      <path
        d="M100 12C58 12 42 44 42 84C42 118 34 146 30 172C48 184 76 182 100 182C124 182 152 184 170 172C166 146 158 118 158 84C158 44 142 12 100 12Z"
        fill={hair}
      />

      {/* Legs and red shoes */}
      <path d="M86 220V242M114 220V242" stroke={ink} strokeWidth="16" strokeLinecap="round" />
      <path d="M70 254Q69 239 85 239H96V254Z" fill={red} stroke={redDark} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M130 254Q131 239 115 239H104V254Z" fill={red} stroke={redDark} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Waving arm, with a fluffy cuff */}
      <g className="mini-me-arm">
        <path d="M134 172Q160 168 168 142" fill="none" stroke={coat} strokeWidth="20" strokeLinecap="round" />
        <circle cx="172" cy="120" r="11" fill={skin} />
        <g fill={fur}>
          <circle cx="161" cy="134" r="8" />
          <circle cx="171" cy="133" r="8" />
          <circle cx="179" cy="138" r="7" />
        </g>
      </g>

      {/* Coat */}
      <path
        d="M80 148H120C138 148 143 160 144 174L151 217Q152 227 141 227H59Q48 227 49 217L56 174C57 160 62 148 80 148Z"
        fill={coat}
      />
      <path
        d="M100 202V226M67 208L65 219M134 208L136 219M136 180L138 188"
        fill="none"
        stroke={coatEdge}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Red belt, tied in a bow */}
      <path d="M54 193Q100 201 146 193L147 201Q100 209 53 201Z" fill={red} />
      <path d="M100 201L92 220M101 201L111 219" stroke={red} strokeWidth="6" strokeLinecap="round" />
      <path d="M100 200Q86 186 82 195Q80 208 100 202Q120 208 118 195Q114 186 100 200Z" fill={red} stroke={redDark} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="100" cy="200" r="4.5" fill={redDark} />

      {/* Fluffy collar */}
      <g fill={fur}>
        {collar.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>
      {/* Short curved strokes make it look furry */}
      <path
        d="M57 151q4 4 9 2M66 163q4 5 9 2M77 173q4 5 9 2M90 181q4 4 8 1M71 150q4 5 9 3M78 161q4 5 9 2M143 151q-4 4-9 2M134 163q-4 5-9 2M123 173q-4 5-9 2M110 181q-4 4-8 1M129 150q-4 5-9 3M122 161q-4 5-9 2"
        fill="none"
        stroke={furLight}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M88 136H112V152L100 170L88 152Z" fill="#e9b89b" />

      {/* Arm with phone */}
      <path d="M62 174Q46 192 66 203" fill="none" stroke={coatEdge} strokeWidth="21" strokeLinecap="round" />
      <path d="M62 174Q46 192 66 203" fill="none" stroke={coat} strokeWidth="18" strokeLinecap="round" />
      <rect x="73" y="180" width="18" height="30" rx="5" fill={red} />
      <rect x="76" y="184" width="12" height="22" rx="2" fill="#fff0f4" />
      <circle cx="77" cy="204" r="8.5" fill={skin} />
      <g fill={fur}>
        <circle cx="67" cy="197" r="6.5" />
        <circle cx="66" cy="206" r="6.5" />
        <circle cx="68" cy="213" r="5" />
      </g>

      {/* Face */}
      <path d="M56 86C56 54 74 38 100 38C126 38 144 54 144 86C144 120 124 144 100 144C76 144 56 120 56 86Z" fill={skin} />
      <ellipse cx="69" cy="118" rx="8" ry="5" fill="#f2a3a5" opacity="0.75" />
      <ellipse cx="131" cy="118" rx="8" ry="5" fill="#f2a3a5" opacity="0.75" />

      {/* Hair in front, parted in the middle */}
      <path d="M102 30C72 28 48 48 50 104C56 84 66 72 82 64C92 59 99 52 102 42Z" fill={hair} />
      <path d="M98 30C128 28 152 48 150 104C144 84 134 72 118 64C108 59 101 52 98 42Z" fill={hair} />

      {/* Red bow */}
      <g transform="rotate(24 138 40)" stroke={redDark} strokeWidth="2" strokeLinejoin="round">
        <path d="M138 40Q122 24 118 32Q115 42 119 49Q123 55 138 40Z" fill={red} />
        <path d="M138 40Q154 24 158 32Q161 42 157 49Q153 55 138 40Z" fill={red} />
        <circle cx="138" cy="40" r="5" fill={red} />
      </g>

      {/* Eyes and glasses */}
      <g className="mini-me-eyes">
        <circle cx="78.5" cy="96" r="11.5" fill="#fff" />
        <circle cx="121.5" cy="96" r="11.5" fill="#fff" />
        <g style={pupil}>
          <circle cx="78.5" cy="96" r="8.5" fill={ink} />
          <circle cx="121.5" cy="96" r="8.5" fill={ink} />
          <circle cx="81.5" cy="92.5" r="3" fill="#fff" />
          <circle cx="124.5" cy="92.5" r="3" fill="#fff" />
        </g>
      </g>
      <g fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round">
        <circle cx="78.5" cy="96" r="18.5" />
        <circle cx="121.5" cy="96" r="18.5" />
        <path d="M97 93Q100 91 103 93" />
      </g>
      <path d="M97 113Q100 116 103 113" fill="none" stroke="#d99a7d" strokeWidth="3" strokeLinecap="round" />
      <path d="M88 123Q100 136 112 123Z" fill="#fff" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
