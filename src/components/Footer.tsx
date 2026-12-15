import Link from "next/link";
import { profile } from "@/content/site";
import { LocalTime } from "./LocalTime";

// One quiet line: the contact section above already carries the details.
export function Footer() {
  return (
    <footer className="no-print border-t border-paper/10 bg-ink text-paper/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 font-mono text-[0.68rem] tracking-[0.18em] uppercase sm:flex-row sm:items-center sm:justify-between">
        <span>
          © 2026 {profile.firstName} {profile.lastName} · Melbourne
          <LocalTime timeZone={profile.timezone} />
        </span>
        <span className="flex gap-5">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
            LinkedIn ↗
          </a>
          <Link href="/resume" className="hover:text-paper">
            Résumé
          </Link>
          <span aria-hidden>🐾</span>
        </span>
      </div>
    </footer>
  );
}
