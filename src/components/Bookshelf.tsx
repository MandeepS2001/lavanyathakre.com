"use client";

import { useEffect, useRef, useState } from "react";

// Hero illustration: a shelf of books whose spines read like a bar chart,
// with a black cat asleep across the two tallest. It wakes when the pointer
// comes near (or on tap), follows the pointer with its eyes, then dozes off.

const INK = "#221b26";
const PAPER = "#f5efe4";

type Book = { x: number; w: number; h: number; fill: string; outline?: boolean };

const SHELF_Y = 380;

const books: Book[] = [
  { x: 40, w: 42, h: 150, fill: "#b0435a" },
  { x: 86, w: 34, h: 196, fill: "#5e7a63" },
  { x: 124, w: 50, h: 128, fill: "#e9dcc2", outline: true },
  { x: 178, w: 38, h: 218, fill: "#6b4e71" },
  { x: 220, w: 50, h: 272, fill: "#d9a441" },
  { x: 274, w: 46, h: 272, fill: "#8e3a4e" },
  { x: 324, w: 32, h: 170, fill: "#9bb39d" },
];

// The dashed "trend line" through the tops of the spines.
const trend = books.map((b) => [b.x + b.w / 2, SHELF_Y - b.h - 8]);

// Kept outside the component: only ever called from event handlers.
const rand = (min: number, max: number) => min + Math.random() * (max - min);

const PURRS = ["purrrr…", "mrrp!", "more pets pls", "*slow blink*", "ok one more", "*headbutt*"];

const EYE_L = { x: 217, y: 81 };
const EYE_R = { x: 235, y: 81 };

export function Bookshelf() {
  const svgRef = useRef<SVGSVGElement>(null);
  const sleepTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [awake, setAwake] = useState(false);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [pets, setPets] = useState(0);
  const [hearts, setHearts] = useState<{ id: number; left: number; drift: number }[]>([]);
  const [line, setLine] = useState<string | null>(null);
  const [petted, setPetted] = useState(false);
  const lineTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const heartId = useRef(0);

  useEffect(() => {
    const raw = Number(window.localStorage.getItem("cat-pets") ?? 0);
    // Only trust a sane whole number from storage.
    const saved = Number.isSafeInteger(raw) && raw > 0 ? Math.min(raw, 999_999) : 0;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage after mount
    if (saved > 0) setPets(saved);
  }, []);

  const pet = () => {
    wake(4000);
    setPets((n) => {
      const next = n + 1;
      window.localStorage.setItem("cat-pets", String(next));
      return next;
    });
    heartId.current += 2;
    const id = heartId.current;
    setHearts((h) => [
      ...h.slice(-6),
      { id, left: rand(40, 50), drift: rand(-20, 20) },
      { id: id + 1, left: rand(46, 56), drift: rand(-20, 20) },
    ]);
    setLine(PURRS[Math.floor(rand(0, PURRS.length))]);
    clearTimeout(lineTimer.current);
    lineTimer.current = setTimeout(() => setLine(null), 2200);
    setPetted(false);
    requestAnimationFrame(() => setPetted(true));
    setTimeout(() => setPetted(false), 500);
  };

  const wake = (ms: number) => {
    setAwake(true);
    clearTimeout(sleepTimer.current);
    sleepTimer.current = setTimeout(() => setAwake(false), ms);
  };

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!svgRef.current) return;
      const r = svgRef.current.getBoundingClientRect();
      const scale = r.width / 520;
      const cx = r.left + 226 * scale;
      const cy = r.top + (81 + 24) * scale;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > 480) return;
      setLook({ x: (dx / (dist || 1)) * 1.8, y: (dy / (dist || 1)) * 1.4 });
      wake(2500);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      clearTimeout(sleepTimer.current);
      clearTimeout(lineTimer.current);
    };
  }, []);

  return (
    <figure
      className={`shelf relative mx-auto w-full max-w-[520px] ${awake ? "is-awake" : ""} ${petted ? "is-petted" : ""}`}
    >
      <svg
        ref={svgRef}
        viewBox="0 -24 520 444"
        role="img"
        aria-label="Illustration: a black cat napping on a shelf of books whose spines rise and fall like a bar chart."
        className="h-auto w-full"
      >
        {/* chart gridlines */}
        {[130, 205, 280].map((y) => (
          <line key={y} x1="20" x2="500" y1={y} y2={y} stroke={INK} strokeOpacity="0.08" strokeDasharray="4 6" />
        ))}

        {/* upright books */}
        {books.map((b, i) => {
          const top = SHELF_Y - b.h;
          return (
            <g key={i}>
              <rect
                x={b.x}
                y={top}
                width={b.w}
                height={b.h}
                rx="3"
                fill={b.fill}
                stroke={b.outline ? INK : "none"}
                strokeOpacity="0.35"
              />
              <line x1={b.x + 4} x2={b.x + b.w - 4} y1={top + 14} y2={top + 14} stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
              <line x1={b.x + 4} x2={b.x + b.w - 4} y1={SHELF_Y - 14} y2={SHELF_Y - 14} stroke={INK} strokeOpacity="0.25" strokeWidth="2" />
              <rect
                x={b.x + b.w / 2 - 5}
                y={top + b.h * 0.32}
                width="10"
                height={Math.min(60, b.h * 0.3)}
                rx="2"
                fill={PAPER}
                fillOpacity="0.55"
              />
            </g>
          );
        })}

        {/* a stack lying flat, with a cup of tea */}
        <rect x="368" y="314" width="112" height="22" rx="3" fill="#5e7a63" />
        <rect x="378" y="336" width="96" height="22" rx="3" fill="#e9dcc2" stroke={INK} strokeOpacity="0.35" />
        <rect x="372" y="358" width="108" height="22" rx="3" fill="#6b4e71" />
        <g>
          <path d="M404 278 h36 v26 a8 8 0 0 1 -8 8 h-20 a8 8 0 0 1 -8 -8 z" fill={PAPER} stroke={INK} strokeWidth="2.5" />
          <path d="M440 284 a9 9 0 0 1 0 18" fill="none" stroke={INK} strokeWidth="2.5" />
          <path d="M414 270 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <path d="M428 270 q-6 -8 0 -16 q6 -8 0 -16" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* trend line through the spines */}
        <polyline
          points={trend.map((p) => p.join(",")).join(" ")}
          fill="none"
          stroke="#b0435a"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeLinejoin="round"
        />
        {trend.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill={PAPER} stroke="#b0435a" strokeWidth="2" />
        ))}

        {/* the cat */}
        <g className="cat-squish">
          <path
            className="cat-tail"
            d="M318 96 C 350 102, 348 140, 340 168 C 334 190, 344 206, 358 198"
            fill="none"
            stroke={INK}
            strokeWidth="11"
            strokeLinecap="round"
          />
          <ellipse cx="276" cy="86" rx="56" ry="24" fill={INK} />
          <circle cx="226" cy="80" r="23" fill={INK} />
          <g className="cat-ear">
            <polygon points="207,68 210,42 228,60" fill={INK} />
            <polygon points="211,63 212,50 221,59" fill="#f1d9dc" />
          </g>
          <g className="cat-ear">
            <polygon points="226,59 243,42 246,67" fill={INK} />
            <polygon points="232,58 241,49 242,62" fill="#f1d9dc" />
          </g>
          <g className="cat-eyes" style={{ opacity: awake ? 0 : 1 }}>
            <path d="M212 82 q5 4 10 0" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
            <path d="M230 82 q5 4 10 0" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
          </g>
          <g className="cat-eyes" style={{ opacity: awake ? 1 : 0 }}>
            {[EYE_L, EYE_R].map((e) => (
              <g key={e.x}>
                <ellipse cx={e.x} cy={e.y} rx="5" ry="5.6" fill="#d9a441" />
                <ellipse cx={e.x + look.x} cy={e.y + look.y} rx="1.7" ry="4.2" fill={INK} />
              </g>
            ))}
          </g>
          <polygon points="223,89 229,89 226,92" fill="#b0435a" />
          <ellipse cx="236" cy="105" rx="13" ry="5" fill={INK} />
          <ellipse cx="260" cy="107" rx="12" ry="4" fill={INK} />
        </g>
        <g
          className="cat-zzz"
          style={{ opacity: awake ? 0 : 1 }}
          fill="#5b5160"
          fontFamily="var(--font-instrument), Georgia, serif"
          fontStyle="italic"
        >
          <text className="cat-z" x="194" y="46" fontSize="16">z</text>
          <text className="cat-z" x="180" y="26" fontSize="21">z</text>
          <text className="cat-z" x="164" y="2" fontSize="27">z</text>
        </g>

        {/* shelf */}
        <rect x="20" y={SHELF_Y} width="480" height="12" rx="2" fill="#3a2e35" />
        <rect x="64" y={SHELF_Y + 12} width="10" height="20" fill="#3a2e35" />
        <rect x="446" y={SHELF_Y + 12} width="10" height="20" fill="#3a2e35" />
      </svg>
      {/* invisible button over the cat so it can be petted by mouse, touch or keyboard */}
      <button
        type="button"
        onClick={pet}
        aria-label="Pet the cat"
        className="absolute top-[11%] left-[37%] h-[30%] w-[36%] rounded-full"
      />
      {hearts.map((h) => (
        <span
          key={h.id}
          aria-hidden
          className="heart"
          style={{ left: `${h.left}%`, top: "8%", ["--drift" as string]: `${h.drift}px` }}
          onAnimationEnd={() => setHearts((all) => all.filter((x) => x.id !== h.id))}
        >
          ♥
        </span>
      ))}
      {line && (
        <p
          role="status"
          className="speech absolute top-[-4%] left-[8%] rounded-2xl rounded-br-sm border border-line bg-card px-3 py-1.5 font-mono text-xs text-ink shadow-sm"
        >
          {line}
        </p>
      )}
      <figcaption className="mt-3 text-center font-mono text-[0.7rem] tracking-wide text-ink-faint">
        Fig. 1: Books on the shelf, sorted by nothing in particular. Cat not to scale.
        <span className="mt-1 block text-rose">
          {pets > 0 ? `Pets given: ${pets} ♥` : "(Go on, pet the cat.)"}
        </span>
      </figcaption>
    </figure>
  );
}
