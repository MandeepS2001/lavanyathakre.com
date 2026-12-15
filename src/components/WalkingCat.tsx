// A side-on black cat, drawn facing right in a 96x72 box with its feet on y=70.
// Add the `is-walking` class to a parent to run the walk cycle.

const INK = "#221b26";

export function WalkingCat() {
  return (
    <g className="walk-cat">
      <path className="walk-tail" d="M20 38 C 6 34, 2 16, 12 6" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <g className="walk-leg walk-leg-a">
        <line x1="28" y1="46" x2="28" y2="68" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className="walk-leg walk-leg-b">
        <line x1="36" y1="46" x2="36" y2="68" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className="walk-leg walk-leg-b">
        <line x1="62" y1="46" x2="62" y2="68" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className="walk-leg walk-leg-a">
        <line x1="70" y1="46" x2="70" y2="68" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      </g>
      <g className="walk-body">
        <ellipse cx="48" cy="40" rx="30" ry="15" fill={INK} />
        <circle cx="80" cy="27" r="14" fill={INK} />
        <polygon points="70,20 72,4 81,15" fill={INK} />
        <polygon points="80,15 90,3 92,20" fill={INK} />
        <polygon points="73,16 74,9 78,14" fill="#f1d9dc" />
        <ellipse cx="85" cy="26" rx="3" ry="3.6" fill="#d9a441" />
        <ellipse cx="85.6" cy="26" rx="1" ry="3" fill={INK} />
        <polygon points="93,31 95,31 94,33" fill="#b0435a" />
        <line x1="88" y1="33" x2="102" y2="31" stroke={INK} strokeOpacity="0.5" strokeWidth="1" />
        <line x1="88" y1="35" x2="102" y2="36" stroke={INK} strokeOpacity="0.5" strokeWidth="1" />
      </g>
    </g>
  );
}

// A single paw print, centred on (0,0), about 14 units across.
export function Paw({
  x,
  y,
  rotate = 0,
  className = "",
  style,
}: {
  x: number;
  y: number;
  rotate?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} className={className} style={style}>
      <ellipse cx="0" cy="3" rx="4.6" ry="3.8" />
      <circle cx="-5" cy="-3" r="1.9" />
      <circle cx="-1.8" cy="-5.6" r="1.9" />
      <circle cx="1.8" cy="-5.6" r="1.9" />
      <circle cx="5" cy="-3" r="1.9" />
    </g>
  );
}
