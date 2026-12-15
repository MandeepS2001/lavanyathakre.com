// Small decorative illustrations for the project cards. They hint at the
// shape of each project; they are not plots of real data.

const INK = "#221b26";

function Leaf() {
  return (
    <svg viewBox="0 0 320 180" aria-hidden className="h-full w-full">
      <rect width="320" height="180" fill="#e6eee4" />
      {[40, 80, 120, 160].map((y) => (
        <line key={y} x1="0" x2="320" y1={y} y2={y} stroke={INK} strokeOpacity="0.06" />
      ))}
      <path d="M160 150 C 90 140, 80 60, 170 30 C 230 70, 230 140, 160 150 Z" fill="#5e7a63" />
      <path d="M160 150 C 165 110, 170 70, 170 30" stroke="#e6eee4" strokeWidth="3" fill="none" />
      {[60, 85, 110, 132].map((y, i) => (
        <path key={i} d={`M${167 - i} ${y} q -18 -6 -30 -2 M${167 - i} ${y + 4} q 18 -8 28 -4`} stroke="#e6eee4" strokeWidth="2" fill="none" />
      ))}
      <g fontFamily="var(--font-jetbrains), monospace" fontSize="9" fill={INK} fillOpacity="0.55">
        <text x="230" y="40">CO₂e ✓</text>
        <text x="230" y="56">validated</text>
      </g>
      <path d="M210 120 l12 12 l22 -26" stroke="#b0435a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Deterministic pseudo-random scatter, computed once at module load.
const volcanoPoints: [number, number, string][] = (() => {
  const pts: [number, number, string][] = [];
  let seed = 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 120; i++) {
    const fc = (rnd() - 0.5) * 2;
    const p = Math.abs(fc) * (0.6 + rnd() * 1.2) + rnd() * 0.3;
    const sig = p > 0.9 && Math.abs(fc) > 0.45;
    pts.push([160 + fc * 130, 160 - p * 80, sig ? (fc > 0 ? "#b0435a" : "#5e7a63") : "#8a7f8c"]);
  }
  return pts;
})();

function Volcano() {
  const pts = volcanoPoints;
  return (
    <svg viewBox="0 0 320 180" aria-hidden className="h-full w-full">
      <rect width="320" height="180" fill="#f4e7e4" />
      <line x1="20" x2="300" y1="160" y2="160" stroke={INK} strokeOpacity="0.3" />
      <line x1="160" x2="160" y1="15" y2="160" stroke={INK} strokeOpacity="0.15" />
      <line x1="20" x2="300" y1="88" y2="88" stroke={INK} strokeOpacity="0.2" strokeDasharray="3 4" />
      {pts.map(([x, y, c], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="2.6" fill={c} fillOpacity="0.8" />
      ))}
      <g fontFamily="var(--font-jetbrains), monospace" fontSize="9" fill={INK} fillOpacity="0.55">
        <text x="24" y="174">log₂ FC</text>
      </g>
    </svg>
  );
}

function Dashboard() {
  const bars = [38, 52, 44, 70, 58, 82, 64];
  return (
    <svg viewBox="0 0 320 180" aria-hidden className="h-full w-full">
      <rect width="320" height="180" fill="#ece5f0" />
      <rect x="16" y="16" width="288" height="148" rx="8" fill="#fbf7f0" stroke={INK} strokeOpacity="0.12" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={28 + i * 92} y="28" width="80" height="34" rx="5" fill={["#f1d9dc", "#e6eee4", "#f6ead0"][i]} />
          <rect x={36 + i * 92} y="36" width="30" height="5" rx="2" fill={INK} fillOpacity="0.3" />
          <rect x={36 + i * 92} y="46" width="46" height="9" rx="2" fill={INK} fillOpacity="0.7" />
        </g>
      ))}
      {bars.map((h, i) => (
        <rect key={i} x={32 + i * 22} y={152 - h} width="14" height={h} rx="2" fill={i === 5 ? "#b0435a" : "#6b4e71"} fillOpacity={i === 5 ? 1 : 0.7} />
      ))}
      <polyline points="200,140 222,128 244,132 266,108 288,96" fill="none" stroke="#5e7a63" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[200, 222, 244, 266, 288].map((x, i) => (
        <circle key={x} cx={x} cy={[140, 128, 132, 108, 96][i]} r="3.5" fill="#fbf7f0" stroke="#5e7a63" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function ProjectArt({ kind }: { kind: "leaf" | "volcano" | "dashboard" }) {
  if (kind === "leaf") return <Leaf />;
  if (kind === "volcano") return <Volcano />;
  return <Dashboard />;
}
