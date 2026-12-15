"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/content/site";

const links = [
  { href: "/#story", label: "Story" },
  { href: "/#work", label: "Work" },
  { href: "/#projects", label: "Projects" },
  { href: "/resume", label: "Résumé" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the phone menu with Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="no-print sticky top-0 z-40 bg-paper/85 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link
          href="/"
          onClick={close}
          className="py-1 font-serif text-[1.6rem] leading-none tracking-tight md:text-[2.1rem]"
        >
          {profile.firstName} <em className="text-rose">{profile.lastName}</em>
        </Link>

        {/* desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className="eyebrow block rounded-full px-4 py-3 text-ink-soft transition-colors hover:bg-ink/5 hover:text-rose aria-[current=page]:text-rose"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link
              href="/contact"
              aria-current={pathname === "/contact" ? "page" : undefined}
              className="eyebrow block rounded-full border border-rose/60 px-5 py-3 text-rose transition-colors hover:bg-rose hover:text-paper aria-[current=page]:bg-rose aria-[current=page]:text-paper"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* phones */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="eyebrow rounded-full border border-ink/20 px-4 py-3 md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-6 pt-2 pb-5 md:hidden">
          {[...links, { href: "/contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={close}
                className="flex items-baseline border-b border-line py-4 font-serif text-3xl hover:text-rose"
              >
                {l.label}
                <span className="leader" aria-hidden />
                <span className="font-mono text-xs text-ink-faint">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
