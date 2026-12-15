"use client";

import { useEffect } from "react";

const PAW_PATH =
  "M0 3a4.6 3.8 0 1 0 .01 0zM-5 -3a1.9 1.9 0 1 0 .01 0zM-1.8 -5.6a1.9 1.9 0 1 0 .01 0zM1.8 -5.6a1.9 1.9 0 1 0 .01 0zM5 -3a1.9 1.9 0 1 0 .01 0z";

// Leaves a faint trail of paw prints behind the mouse. Mouse only, skipped
// for reduced motion, and capped so it never piles up DOM nodes.
export function PawTrail() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let last: { x: number; y: number } | null = null;
    let left = false;
    const live: SVGSVGElement[] = [];

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!last) {
        last = { x: e.clientX, y: e.clientY };
        return;
      }
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      if (Math.hypot(dx, dy) < 70) return;
      last = { x: e.clientX, y: e.clientY };
      left = !left;

      const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
      const nx = -dy / Math.hypot(dx, dy);
      const ny = dx / Math.hypot(dx, dy);
      const off = left ? 6 : -6;

      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "-8 -8 16 16");
      svg.setAttribute("aria-hidden", "true");
      svg.classList.add("paw-trail");
      svg.style.left = `${e.clientX + 14 + nx * off - 6}px`;
      svg.style.top = `${e.clientY + 18 + ny * off - 6}px`;
      svg.style.rotate = `${angle}deg`;
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", PAW_PATH);
      svg.appendChild(path);
      document.body.appendChild(svg);
      live.push(svg);
      svg.addEventListener("animationend", () => {
        svg.remove();
        live.splice(live.indexOf(svg), 1);
      });
      if (live.length > 14) live.shift()?.remove();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      live.forEach((s) => s.remove());
    };
  }, []);

  return null;
}
