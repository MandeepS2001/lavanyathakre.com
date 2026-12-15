"use client";

import { useEffect, useRef, useState } from "react";

// "Off the clock" illustration: a reading nook with a lamp, an armchair, an
// open book and a cat curled up next to it. The tail swishes on hover; a
// click or tap wakes the cat for a moment.

const INK = "#221b26";
const PAPER = "#f5efe4";

export function ReadingNook() {
  const [awake, setAwake] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const wake = () => {
    setAwake(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAwake(false), 3200);
  };

  return (
    <svg
      viewBox="0 0 520 360"
      role="img"
      aria-label="Illustration: a cosy reading nook with a lamp, an armchair, an open book and a cat curled up asleep on the cushion."
      className={`nook block h-auto w-full ${awake ? "is-awake" : ""}`}
    >
      <defs>
        <radialGradient id="lamp-glow">
          <stop offset="0" stopColor="#d9a441" stopOpacity="0.45" />
          <stop offset="1" stopColor="#d9a441" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="520" height="360" fill="#fbf7f0" />
      <rect y="318" width="520" height="42" fill="#ede4d3" />
      <circle cx="92" cy="120" r="140" fill="url(#lamp-glow)" />

      {/* framed portrait of a very important cat */}
      <rect x="262" y="22" width="72" height="72" rx="4" fill={PAPER} stroke="#3a2e35" strokeWidth="5" />
      <polygon points="282,62 285,40 296,54" fill={INK} />
      <polygon points="300,54 311,40 314,62" fill={INK} />
      <ellipse cx="298" cy="68" rx="20" ry="17" fill={INK} />
      <circle cx="291" cy="66" r="2.6" fill="#d9a441" />
      <circle cx="305" cy="66" r="2.6" fill="#d9a441" />

      {/* floor lamp */}
      <line x1="92" y1="96" x2="92" y2="318" stroke="#3a2e35" strokeWidth="5" />
      <ellipse cx="92" cy="320" rx="26" ry="6" fill="#3a2e35" />
      <path d="M62 98 h60 l-12 -38 h-36 z" fill="#d9a441" />

      {/* rug + armchair */}
      <ellipse cx="290" cy="330" rx="190" ry="16" fill="#5e7a63" fillOpacity="0.28" />
      <rect x="182" y="112" width="216" height="150" rx="44" fill="#b0435a" />
      <rect x="204" y="226" width="172" height="52" rx="16" fill="#c9667a" />
      <rect x="150" y="186" width="64" height="118" rx="28" fill="#8e3a4e" />
      <rect x="366" y="186" width="64" height="118" rx="28" fill="#8e3a4e" />
      <rect x="196" y="270" width="188" height="36" rx="10" fill="#8e3a4e" />
      <rect x="196" y="304" width="12" height="16" fill="#3a2e35" />
      <rect x="372" y="304" width="12" height="16" fill="#3a2e35" />

      {/* open book on the cushion */}
      <path d="M212 226 q 22 -12 44 -2 v 8 q -22 -10 -44 2 z" fill={INK} fillOpacity="0.25" />
      <path d="M214 222 q 20 -12 42 -2 l 0 -4 q -20 -10 -42 2 z" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      <path d="M256 220 q 22 -10 42 2 l 0 -4 q -20 -12 -42 -2 z" fill={PAPER} stroke={INK} strokeWidth="1.5" />

      {/* the cat, curled up */}
      <g className="is-clickable" onClick={wake}>
        <rect x="270" y="180" width="120" height="70" fill="transparent" />
        <path
          className="nook-tail"
          d="M362 222 C 378 244, 336 250, 302 238"
          fill="none"
          stroke={INK}
          strokeWidth="9"
          strokeLinecap="round"
        />
        <ellipse cx="330" cy="212" rx="40" ry="22" fill={INK} />
        <g className="nook-head" style={{ translate: awake ? "0 -8px" : "0 0" }}>
          <circle cx="300" cy="216" r="16" fill={INK} />
          <g className="cat-ear">
            <polygon points="287,207 289,188 299,202" fill={INK} />
          </g>
          <g className="cat-ear">
            <polygon points="301,202 312,188 314,207" fill={INK} />
          </g>
          {awake ? (
            <g>
              <ellipse cx="294" cy="216" rx="3.4" ry="3.8" fill="#d9a441" />
              <ellipse cx="306" cy="216" rx="3.4" ry="3.8" fill="#d9a441" />
              <ellipse cx="294" cy="216" rx="1.1" ry="3" fill={INK} />
              <ellipse cx="306" cy="216" rx="1.1" ry="3" fill={INK} />
            </g>
          ) : (
            <g>
              <path d="M292 218 q4 3 8 0" fill="none" stroke={PAPER} strokeWidth="1.8" strokeLinecap="round" />
              <path d="M303 218 q4 3 8 0" fill="none" stroke={PAPER} strokeWidth="1.8" strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
      {awake ? (
        <g className="speech" aria-hidden>
          <rect x="226" y="146" width="70" height="26" rx="13" fill={PAPER} stroke={INK} strokeWidth="1.5" />
          <text x="261" y="164" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="13" fill={INK}>
            mrrow?
          </text>
        </g>
      ) : (
        <g fill="#5b5160" fontFamily="var(--font-instrument), Georgia, serif" fontStyle="italic" aria-hidden>
          <text x="318" y="178" fontSize="14">z</text>
          <text x="328" y="164" fontSize="18">z</text>
        </g>
      )}

      {/* side table with tea and a to-read pile */}
      <rect x="440" y="236" width="70" height="8" rx="2" fill="#3a2e35" />
      <rect x="471" y="244" width="8" height="74" fill="#3a2e35" />
      <rect x="446" y="218" width="58" height="18" rx="3" fill="#6b4e71" />
      <rect x="450" y="200" width="50" height="18" rx="3" fill="#e9dcc2" stroke={INK} strokeOpacity="0.35" />
      <path d="M462 176 h24 v18 a6 6 0 0 1 -6 6 h-12 a6 6 0 0 1 -6 -6 z" fill={PAPER} stroke={INK} strokeWidth="2" />
      <path d="M486 181 a6 6 0 0 1 0 12" fill="none" stroke={INK} strokeWidth="2" />
      <path d="M470 168 q-4 -6 0 -12 M478 168 q-4 -6 0 -12" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
