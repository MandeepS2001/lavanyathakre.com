import Link from "next/link";
import { profile } from "@/content/site";
import { LocalTime } from "./LocalTime";

export function Footer() {
  return (
    <footer className="no-print border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="eyebrow text-paper/50">Get in touch</p>
            <a
              href={`mailto:${profile.email}`}
              className="mt-3 block font-serif text-2xl break-all hover:text-rose-soft md:text-3xl"
            >
              {profile.email}
            </a>
            <p className="eyebrow mt-4 text-paper/50">
              Melbourne, VIC · Australia
              <LocalTime timeZone={profile.timezone} />
            </p>
          </div>
          <div>
            <p className="eyebrow text-paper/50">Elsewhere</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-rose-soft">
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-paper/50">Around here</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/#story" className="hover:text-rose-soft">Story</Link>
              </li>
              <li>
                <Link href="/#projects" className="hover:text-rose-soft">Projects</Link>
              </li>
              <li>
                <Link href="/resume" className="hover:text-rose-soft">Résumé</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 font-mono text-[0.68rem] tracking-[0.18em] text-paper/45 uppercase sm:flex-row sm:justify-between">
          <span>© 2026 {profile.firstName} {profile.lastName}</span>
          <span>Nagpur → Monash → Melbourne · 🐾</span>
        </div>
      </div>
    </footer>
  );
}
