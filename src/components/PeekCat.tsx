"use client";

import { useEffect, useState } from "react";

const lines = [
  "mrrp?",
  "have you tried turning the data off and on again",
  "this dashboard needs more cats",
  "*sits on keyboard*",
  "p < 0.05 (purr < 0.05)",
  "she's open to roles. i'm open to snacks.",
];

// A small cat that peeks up from the bottom corner once you start scrolling.
// Clicking it gets a different remark each time.
export function PeekCat() {
  const [visible, setVisible] = useState(false);
  const [line, setLine] = useState<number | null>(null);

  useEffect(() => {
    // Show after the hero, but duck out of the way while the contact form is on screen.
    let scrolled = false;
    let contactInView = false;
    const update = () => setVisible(scrolled && !contactInView);
    const onScroll = () => {
      scrolled = window.scrollY > 500;
      update();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const contact = document.getElementById("contact");
    const io = new IntersectionObserver(([e]) => {
      contactInView = e.isIntersecting;
      update();
    });
    if (contact) io.observe(contact);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const speak = () => setLine((l) => (l === null ? 0 : (l + 1) % lines.length));

  return (
    <div
      className={`no-print fixed right-5 bottom-0 z-30 flex flex-col items-end transition-[translate,opacity] duration-500 motion-reduce:transition-opacity ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
      aria-hidden={!visible}
    >
      {line !== null && (
        <p
          role="status"
          className="mb-1 max-w-52 rounded-2xl rounded-br-sm border border-line bg-card px-3 py-2 font-mono text-xs text-ink shadow-sm"
        >
          {lines[line]}
        </p>
      )}
      <button
        type="button"
        onClick={speak}
        tabIndex={visible ? 0 : -1}
        aria-label="Say hi to the cat"
        className="block cursor-pointer rounded-t-full"
      >
        <svg viewBox="0 0 80 52" width="80" height="52" aria-hidden>
          <g stroke="#f5efe4" strokeWidth="5" strokeLinejoin="round">
            <polygon points="12,30 16,2 34,22" />
            <polygon points="46,22 64,2 68,30" />
            <ellipse cx="40" cy="44" rx="30" ry="26" />
          </g>
          <polygon points="12,30 16,2 34,22" fill="#221b26" />
          <polygon points="46,22 64,2 68,30" fill="#221b26" />
          <polygon points="18,24 20,10 29,21" fill="#f1d9dc" />
          <polygon points="51,21 60,10 62,24" fill="#f1d9dc" />
          <ellipse cx="40" cy="44" rx="30" ry="26" fill="#221b26" />
          <ellipse cx="29" cy="38" rx="4" ry="5" fill="#d9a441" />
          <ellipse cx="51" cy="38" rx="4" ry="5" fill="#d9a441" />
          <ellipse cx="29" cy="38" rx="1.4" ry="4" fill="#221b26" />
          <ellipse cx="51" cy="38" rx="1.4" ry="4" fill="#221b26" />
          <polygon points="37,46 43,46 40,49" fill="#b0435a" />
        </svg>
      </button>
    </div>
  );
}
