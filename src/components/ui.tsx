import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "@/content/site";

export function SectionHeader({
  eyebrow,
  title,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="reveal mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="eyebrow mb-3 text-rose">{eyebrow}</p>
        <h2 className="max-w-xl font-serif text-5xl leading-[0.95] tracking-tight md:text-6xl">{title}</h2>
      </div>
      {aside ? <p className="max-w-sm text-sm text-ink-soft md:text-right">{aside}</p> : null}
    </div>
  );
}

export function Dot({ className = "bg-rose" }: { className?: string }) {
  return <span aria-hidden className={`inline-block size-1.5 rounded-full ${className}`} />;
}

export function Nav() {
  const links = [
    { href: "/#story", label: "Story" },
    { href: "/#work", label: "Work" },
    { href: "/#projects", label: "Projects" },
    { href: "/resume", label: "Résumé" },
  ];
  return (
    <header className="no-print sticky top-0 z-40 border-b border-line/0 bg-paper/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-serif text-[1.6rem] leading-none tracking-tight md:text-[2.1rem]">
          {profile.firstName} <em className="text-rose">{profile.lastName}</em>
        </Link>
        <ul className="flex items-center gap-5 md:gap-7">
          {links.map((l, i) => (
            <li key={l.href} className={i < 3 ? "hidden sm:block" : ""}>
              <Link href={l.href} className="eyebrow text-ink-soft transition-colors hover:text-rose">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#contact"
              className="eyebrow rounded-full border border-rose/60 px-4 py-2 text-rose transition-colors hover:bg-rose hover:text-paper"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
