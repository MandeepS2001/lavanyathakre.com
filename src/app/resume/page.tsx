import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PrintButton } from "@/components/PrintButton";
import { Nav } from "@/components/Nav";
import { certifications, education, experience, profile, projects, toolkit } from "@/content/site";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.firstName} ${profile.lastName}, ${profile.role} in Melbourne.`,
};

function Heading({ children }: { children: string }) {
  return (
    <h2 className="eyebrow mb-4 border-b border-line pb-2 text-rose print:mb-2 print:pb-1">{children}</h2>
  );
}

export default function Resume() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-4xl px-6 py-14 print:max-w-none print:p-0 print:text-[10.5pt]">
        <div className="no-print mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="eyebrow text-ink-soft hover:text-rose">
            ← Back to the story
          </Link>
          <PrintButton />
        </div>

        <article className="rounded-2xl border border-line bg-card p-8 md:p-12 print:rounded-none print:border-0 print:bg-white print:p-0">
          <header className="border-b border-line pb-6 print:pb-3">
            <h1 className="font-serif text-6xl leading-none tracking-tight print:text-4xl">
              {profile.firstName} <em className="text-rose">{profile.lastName}</em>
            </h1>
            <p className="mt-3 text-lg text-ink-soft print:mt-1 print:text-base">{profile.role}</p>
            <p className="mt-3 font-mono text-xs text-ink-soft print:mt-1">
              {profile.location} ·{" "}
              <a href={`mailto:${profile.email}`} className="hover:text-rose">
                {profile.email}
              </a>{" "}
              ·{" "}
              <a href={profile.linkedin} className="hover:text-rose">
                linkedin.com/in/lavanya-thakre
              </a>
            </p>
          </header>

          <section className="mt-8 print:mt-4">
            <Heading>Profile</Heading>
            <p className="leading-relaxed text-ink-soft">{profile.summary}</p>
          </section>

          <section className="mt-8 print:mt-4">
            <Heading>Core competencies</Heading>
            <dl className="space-y-2">
              {toolkit.map((g) => (
                <div key={g.group} className="sm:flex sm:gap-3">
                  <dt className="shrink-0 font-semibold sm:w-56">{g.group}</dt>
                  <dd className="text-ink-soft">{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8 print:mt-4">
            <Heading>Experience</Heading>
            <ol className="space-y-6 print:space-y-3">
              {experience.map((r) => (
                <li key={r.title + r.dates} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl print:text-lg">
                      {r.title} <span className="text-ink-soft">· {r.company}</span>
                    </h3>
                    <p className="font-mono text-xs text-ink-faint">
                      {r.dates} · {r.place}
                    </p>
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft marker:text-rose">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-8 print:mt-4">
            <Heading>Key data & health-tech projects</Heading>
            <ol className="space-y-6 print:space-y-3">
              {projects.map((p) => (
                <li key={p.id} className="break-inside-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl print:text-lg">
                      {p.title} <span className="text-ink-soft">· {p.role}</span>
                    </h3>
                    {p.when && <p className="font-mono text-xs text-ink-faint">{p.when}</p>}
                  </div>
                  {p.badge && <p className="mt-1 text-sm font-semibold text-rose">★ {p.badge}</p>}
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-soft marker:text-rose">
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-8 grid gap-8 md:grid-cols-2 print:mt-4 print:grid-cols-2 print:gap-4">
            <section className="break-inside-avoid">
              <Heading>Education</Heading>
              <ul className="space-y-3">
                {education.map((e) => (
                  <li key={e.degree}>
                    <p className="font-semibold">{e.degree}</p>
                    <p className="text-sm text-ink-soft">{e.school}</p>
                  </li>
                ))}
              </ul>
            </section>
            <section className="break-inside-avoid">
              <Heading>Certifications</Heading>
              <ul className="space-y-1 text-ink-soft">
                {certifications.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
