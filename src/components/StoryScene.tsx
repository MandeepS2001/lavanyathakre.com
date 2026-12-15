"use client";

import { useEffect, useRef, useState } from "react";
import { Paw, WalkingCat } from "./WalkingCat";

const INK = "#221b26";
const PAPER = "#f5efe4";
const ORANGE = "#e8935a";
const FLOOR_Y = 400;
const CAT_Y = FLOOR_Y - 70;

// Where the cat stands for each step of the story, and which scene shows.
const stops = [
  { x: 300, scene: 0 },
  { x: 404, scene: 1 },
  { x: 110, scene: 2 },
  { x: 132, scene: 2, wonder: true },
];

export const sceneLabels = ["Nagpur", "Monash", "Melbourne"];

function Nagpur() {
  return (
    <g>
      <circle cx="400" cy="150" r="86" fill={ORANGE} fillOpacity="0.22" />
      {/* DNA helix */}
      <g stroke={INK} strokeOpacity="0.45" strokeWidth="2.5" fill="none">
        <path d="M60 120 C 85 90, 110 90, 135 120 S 185 150, 210 120" />
        <path d="M60 120 C 85 150, 110 150, 135 120 S 185 90, 210 120" />
      </g>
      {[72, 90, 110, 160, 180, 198].map((x) => (
        <line key={x} x1={x} x2={x} y1="106" y2="134" stroke="#b0435a" strokeOpacity="0.55" strokeWidth="2" />
      ))}
      {/* microscope */}
      <rect x="68" y="384" width="92" height="16" rx="4" fill={INK} />
      <rect x="104" y="300" width="14" height="86" rx="4" fill={INK} />
      <path d="M118 312 q 42 8 42 58" stroke={INK} strokeWidth="11" fill="none" strokeLinecap="round" />
      <rect x="128" y="346" width="56" height="6" rx="2" fill={INK} />
      <rect x="136" y="236" width="18" height="76" rx="4" fill={INK} transform="rotate(-22 145 274)" />
      {/* flask */}
      <path d="M214 318 h18 v22 l22 44 a7 7 0 0 1 -6 10 h-50 a7 7 0 0 1 -6 -10 l22 -44 z" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <path d="M200 372 h46 l6 12 a7 7 0 0 1 -6 10 h-46 a7 7 0 0 1 -6 -10 z" fill="#5e7a63" fillOpacity="0.8" />
      <circle cx="226" cy="300" r="4" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="2" />
      <circle cx="236" cy="284" r="3" fill="none" stroke={INK} strokeOpacity="0.4" strokeWidth="2" />
      {/* a bowl of Nagpur oranges */}
      <circle cx="458" cy="364" r="15" fill={ORANGE} />
      <circle cx="486" cy="366" r="14" fill={ORANGE} />
      <circle cx="472" cy="350" r="14" fill={ORANGE} />
      <path d="M472 336 q 6 -8 14 -6 q -6 8 -14 6" fill="#5e7a63" />
      <path d="M436 370 h72 a36 26 0 0 1 -72 0 z" fill="#b0435a" />
    </g>
  );
}

function Monash() {
  const dots = [
    [190, 360], [200, 352], [214, 346], [228, 358], [236, 340], [244, 352], [252, 336], [262, 350], [270, 330],
    [280, 344], [290, 320], [300, 312], [204, 330], [196, 318], [222, 366], [258, 362], [276, 358],
  ];
  return (
    <g>
      {/* arched window */}
      <path d="M330 300 v-130 a70 70 0 0 1 140 0 v130 z" fill="#f1d9dc" fillOpacity="0.6" stroke={INK} strokeOpacity="0.15" strokeWidth="2" />
      <line x1="400" x2="400" y1="100" y2="300" stroke={INK} strokeOpacity="0.15" strokeWidth="2" />
      <line x1="330" x2="470" y1="200" y2="200" stroke={INK} strokeOpacity="0.15" strokeWidth="2" />
      {/* award on a wall shelf */}
      <rect x="440" y="312" width="90" height="8" rx="2" fill="#3a2e35" />
      <path d="M470 312 h30 l-4 -10 h-22 z" fill="#d9a441" />
      <path d="M472 264 h26 v14 a13 13 0 0 1 -26 0 z" fill="#d9a441" />
      <rect x="481" y="290" width="8" height="12" fill="#d9a441" />
      <polygon points="485,268 487,273 492,273 488,276 490,281 485,278 480,281 482,276 478,273 483,273" fill={PAPER} />
      {/* books and a mortarboard */}
      <rect x="36" y="378" width="96" height="22" rx="3" fill="#6b4e71" />
      <rect x="44" y="356" width="84" height="22" rx="3" fill="#e9dcc2" stroke={INK} strokeOpacity="0.35" />
      <rect x="40" y="334" width="92" height="22" rx="3" fill="#b0435a" />
      <polygon points="86,302 128,318 86,334 44,318" fill={INK} />
      <rect x="70" y="322" width="32" height="12" fill={INK} />
      <path d="M86 318 l30 8 v20" fill="none" stroke="#d9a441" strokeWidth="2.5" />
      {/* laptop showing a volcano plot */}
      <rect x="150" y="278" width="176" height="110" rx="8" fill={INK} />
      <rect x="158" y="286" width="160" height="94" rx="3" fill="#fbf7f0" />
      <line x1="238" x2="238" y1="294" y2="372" stroke={INK} strokeOpacity="0.15" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={x > 280 || x < 200 ? "#b0435a" : "#8a7f8c"} />
      ))}
      <path d="M128 388 h220 l-10 12 h-200 z" fill="#3a2e35" />
    </g>
  );
}

function Melbourne() {
  const skyline = [
    [30, 70], [74, 120], [112, 90], [150, 200], [176, 150], [214, 110], [250, 170], [286, 130], [330, 230], [360, 160],
    [400, 120], [440, 180], [480, 100],
  ];
  return (
    <g>
      {skyline.map(([x, h], i) => (
        <rect key={i} x={x} y={330 - h} width={i % 3 === 0 ? 34 : 30} height={h} fill="#6b4e71" fillOpacity={0.14 + (i % 2) * 0.06} />
      ))}
      <rect x="342" y="80" width="6" height="20" fill="#6b4e71" fillOpacity="0.25" />
      {/* overhead tram wire */}
      <line x1="0" x2="560" y1="226" y2="232" stroke={INK} strokeOpacity="0.4" strokeWidth="1.5" />
      {/* tram */}
      <path d="M380 296 l26 -64 M380 296 l-26 -64" stroke={INK} strokeWidth="2.5" />
      <rect x="252" y="296" width="276" height="92" rx="12" fill="#5e7a63" />
      <rect x="252" y="352" width="276" height="10" fill="#d9a441" />
      {[268, 318, 368, 418, 468].map((x) => (
        <rect key={x} x={x} y="310" width="40" height="32" rx="4" fill="#fbf7f0" fillOpacity="0.85" />
      ))}
      <rect x="264" y="368" width="70" height="14" rx="2" fill={INK} fillOpacity="0.15" />
      <text x="474" y="380" fontFamily="var(--font-jetbrains), monospace" fontSize="12" fill={PAPER}>
        No. 86
      </text>
      <circle cx="300" cy="392" r="9" fill={INK} />
      <circle cx="480" cy="392" r="9" fill={INK} />
      {/* takeaway coffee */}
      <path d="M58 360 h26 l-3 40 h-20 z" fill="#fbf7f0" stroke={INK} strokeWidth="2.5" />
      <rect x="55" y="354" width="32" height="8" rx="2" fill={INK} />
      <rect x="59" y="372" width="24" height="10" fill="#b0435a" />
    </g>
  );
}

const scenes = [Nagpur, Monash, Melbourne];

type Trail = { key: number; from: number; to: number };

export function StoryScene({ active, animated = true }: { active: number; animated?: boolean }) {
  const stop = stops[Math.min(active, stops.length - 1)];
  const prevX = useRef(stop.x);
  const [facing, setFacing] = useState(1);
  const [walking, setWalking] = useState(false);
  const [trail, setTrail] = useState<Trail | null>(null);
  const [hopping, setHopping] = useState(false);

  const hopTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const hop = () => {
    setHopping(false);
    requestAnimationFrame(() => setHopping(true));
    clearTimeout(hopTimer.current);
    hopTimer.current = setTimeout(() => setHopping(false), 1100);
  };
  useEffect(() => () => clearTimeout(hopTimer.current), []);

  useEffect(() => {
    if (!animated) return;
    const from = prevX.current;
    const to = stop.x;
    prevX.current = to;
    if (from === to) return;
    setFacing(to > from ? 1 : -1);
    setTrail((t) => ({ key: (t?.key ?? 0) + 1, from: from + 48, to: to + 48 }));
    setWalking(true);
    const id = setTimeout(() => setWalking(false), 1400);
    return () => clearTimeout(id);
  }, [stop.x, animated]);

  const prints: { x: number; y: number; delay: number }[] = [];
  if (trail) {
    const dist = trail.to - trail.from;
    const n = Math.max(2, Math.floor(Math.abs(dist) / 24));
    for (let i = 0; i <= n; i++) {
      prints.push({ x: trail.from + (dist * i) / n, y: 428 + (i % 2 ? 7 : -3), delay: (i / n) * 1.2 });
    }
  }

  return (
    <svg
      viewBox="0 0 560 470"
      role="img"
      aria-label={`Illustration for ${sceneLabels[stop.scene]}: a black cat in a little storybook scene.`}
      className={`h-auto w-full ${walking ? "is-walking" : ""} ${hopping ? "is-hopping" : ""}`}
    >
      <rect width="560" height="470" rx="22" fill="#fbf7f0" />
      <rect y={FLOOR_Y + 12} width="560" height={470 - FLOOR_Y - 12} fill="#ede4d3" />
      <rect x="20" y={FLOOR_Y} width="520" height="12" rx="2" fill="#3a2e35" />

      {scenes.map((Scene, i) => (
        <g
          key={i}
          className="scene-layer"
          style={{ opacity: i === stop.scene ? 1 : 0 }}
          aria-hidden={i !== stop.scene}
        >
          <Scene />
        </g>
      ))}

      {trail && (
        <g key={trail.key} fill={INK} fillOpacity="0.35">
          {prints.map((p, i) => (
            <Paw
              key={i}
              x={p.x}
              y={p.y}
              rotate={trail.to > trail.from ? 90 : -90}
              className="paw-step"
              style={{ animationDelay: `${p.delay}s` }}
            />
          ))}
        </g>
      )}

      <g className="cat-travel" style={{ transform: `translate(${stop.x}px, ${CAT_Y}px)` }}>
        <g className="cat-hop is-clickable" onClick={hop}>
          <rect x="-6" y="-6" width="110" height="84" fill="transparent" />
          <g style={{ transform: facing < 0 ? "translateX(96px) scaleX(-1)" : undefined }}>
            <WalkingCat />
          </g>
        </g>
        {hopping && (
          <g className="speech" aria-hidden>
            <rect x={facing < 0 ? -64 : 74} y="-44" width="62" height="26" rx="13" fill={PAPER} stroke={INK} strokeWidth="1.5" />
            <text x={facing < 0 ? -33 : 105} y="-26" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="13" fill={INK}>
              mrrp!
            </text>
          </g>
        )}
        {"wonder" in stop && stop.wonder && (
          <g className="scene-layer">
            <circle cx="70" cy="-8" r="4" fill={PAPER} stroke={INK} strokeWidth="2" />
            <circle cx="58" cy="-26" r="6.5" fill={PAPER} stroke={INK} strokeWidth="2" />
            <ellipse cx="36" cy="-66" rx="62" ry="28" fill={PAPER} stroke={INK} strokeWidth="2" />
            <text x="36" y="-59" textAnchor="middle" fontFamily="var(--font-instrument), serif" fontStyle="italic" fontSize="22" fill={INK}>
              what&rsquo;s next?
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

// The sticky panel beside the story: watches which chapter is in the middle
// of the screen and moves the cat there.
export function StoryPanel({ ids }: { ids: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(els.indexOf(e.target as HTMLElement));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  const sceneIndex = stops[active].scene;

  return (
    <div className="sticky top-24">
      <div className="overflow-hidden rounded-[22px] border border-line shadow-[0_20px_60px_-30px_rgb(34_27_38/0.35)]">
        <StoryScene active={active} />
      </div>
      <ol className="mt-5 flex justify-end gap-6 font-mono text-[0.68rem] tracking-[0.18em] uppercase">
        {sceneLabels.map((label, i) => (
          <li key={label} className={`flex items-center gap-2 transition-colors ${i === sceneIndex ? "text-rose" : "text-ink-faint"}`}>
            0{i + 1} {label}
            <span
              aria-hidden
              className={`h-px bg-current transition-[width] duration-500 ${i === sceneIndex ? "w-8" : "w-3"}`}
            />
          </li>
        ))}
      </ol>
    </div>
  );
}
