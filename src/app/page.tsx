import Link from "next/link";
import { Bookshelf } from "@/components/Bookshelf";
import { Footer } from "@/components/Footer";
import { PeekCat } from "@/components/PeekCat";
import { ProjectArt } from "@/components/ProjectArt";
import { ReadingNook } from "@/components/ReadingNook";
import { StoryPanel, StoryScene } from "@/components/StoryScene";
import { Paw } from "@/components/WalkingCat";
import { Dot, Nav, SectionHeader } from "@/components/ui";
import {
  certifications,
  chapters,
  currentlyReading,
  experience,
  moreProjects,
  profile,
  projects,
  stats,
  toolkit,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Story />
        <Work />
        <Projects />
        <Toolkit />
        <OffTheClock />
        <Contact />
      </main>
      <Footer />
      <PeekCat />
    </>
  );
}

function Hero() {
  return (
    <section className="ruled relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-14 pb-20 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <p className="eyebrow mb-6 flex items-center gap-2 text-rose">
            <Dot /> {profile.status} · Melbourne
          </p>
          <h1 className="font-serif text-[clamp(4.5rem,12vw,9rem)] leading-[0.85] tracking-tight">
            {profile.firstName}
            <br />
            <em className="text-rose">{profile.lastName}</em>
          </h1>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#story"
              className="rounded-full bg-ink px-5 py-3 text-sm text-paper transition-colors hover:bg-rose"
            >
              Start at chapter one ↓
            </a>
            <Link
              href="/resume"
              className="rounded-full border border-ink/25 px-5 py-3 text-sm transition-colors hover:border-rose hover:text-rose"
            >
              Read the résumé →
            </Link>
          </div>
        </div>
        <div>
          <Bookshelf />
          <nav aria-label="Contents" className="mx-auto mt-10 max-w-sm">
            <p className="eyebrow mb-3 text-ink-faint">Contents</p>
            <ol className="space-y-2 font-serif text-lg">
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <a href={`#${c.id}`} className="flex items-baseline hover:text-rose">
                    <span className="font-mono text-xs text-ink-faint">{c.number}</span>
                    <span className="ml-3">{c.place}</span>
                    <span className="leader" aria-hidden />
                    <span className="font-mono text-xs text-ink-faint">p. {i * 2 + 1}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          eyebrow="The story so far"
          title={
            <>
              From lab benches to <em className="text-rose">Power BI</em>
            </>
          }
          aside="A biotechnologist who found out the most interesting part of the experiment was the data."
        />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <ol className="relative border-l border-dashed border-ink/20 pl-8 md:pl-12">
            {chapters.map((c, i) => (
              <li key={c.id} id={c.id} className="reveal relative scroll-mt-28 pb-20 lg:min-h-[78vh] lg:pb-0">
                <RailPaw />
                <p className="eyebrow text-ink-faint">
                  Chapter {c.number} · {c.coords}
                </p>
                <h3 className="mt-3 font-serif text-6xl tracking-tight md:text-7xl">{c.place}</h3>
                <p className="mt-1 font-serif text-2xl text-rose italic">{c.kicker}</p>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{c.body}</p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-line lg:hidden">
                  <StoryScene active={i} animated={false} />
                </div>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {c.stops.map((s) => (
                    <li key={s.title} className="rounded-2xl border border-line bg-card p-5">
                      <p className="eyebrow flex items-center gap-2 text-rose">
                        <Dot className={s.kind === "Work" ? "bg-sage" : s.kind === "Award" ? "bg-mustard" : "bg-rose"} />
                        {s.kind}
                      </p>
                      <p className="mt-3 font-serif text-2xl leading-tight">{s.title}</p>
                      <p className="mt-2 text-sm text-ink-soft">{s.meta}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li id="chapter-next" className="reveal relative lg:min-h-[60vh]">
              <RailPaw faint />
              <p className="eyebrow text-ink-faint">Next chapter · not yet written</p>
              <h3 className="mt-3 max-w-2xl font-serif text-5xl tracking-tight md:text-6xl">
                Wherever good data makes <em className="text-rose">care</em> better.
              </h3>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                Health systems run on data that has to be right. That&rsquo;s the work I want to keep doing: clinical
                systems, BI and health research teams, here in Melbourne.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#contact" className="rounded-full bg-ink px-5 py-3 text-sm text-paper hover:bg-rose">
                  Say hello →
                </a>
                <Link href="/resume" className="rounded-full border border-ink/25 px-5 py-3 text-sm hover:border-rose hover:text-rose">
                  Read the résumé
                </Link>
              </div>
            </li>
          </ol>
          <aside aria-label="Story illustration" className="hidden lg:block">
            <StoryPanel ids={[...chapters.map((c) => c.id), "chapter-next"]} />
          </aside>
        </div>
      </div>
    </section>
  );
}

function RailPaw({ faint = false }: { faint?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="-8 -8 16 16"
      className={`absolute top-1 -left-[2.55rem] size-5 rounded-full bg-paper md:-left-[3.55rem] ${faint ? "fill-ink/30" : "fill-rose"}`}
    >
      <Paw x={0} y={0} />
    </svg>
  );
}

function Work() {
  return (
    <section id="work" className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          eyebrow="Work"
          title={
            <>
              The <em className="text-rose">fine print</em>
            </>
          }
          aside="Updated December 2026"
        />
        <dl className="reveal mb-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col bg-card p-6">
              <dt className="order-2 mt-2 text-sm text-ink-soft">{s.label}</dt>
              <dd className="font-serif text-5xl text-rose">{s.value}</dd>
            </div>
          ))}
        </dl>
        <ol className="space-y-6">
          {experience.map((r) => (
            <li
              key={r.title + r.dates}
              className="reveal grid gap-6 rounded-2xl border border-line bg-card p-6 md:grid-cols-[16rem_1fr] md:p-8"
            >
              <div>
                <p className="eyebrow text-rose">{r.company}</p>
                <h3 className="mt-2 font-serif text-3xl leading-tight">{r.title}</h3>
                <p className="mt-2 font-mono text-xs text-ink-faint">
                  {r.dates} · {r.place}
                </p>
              </div>
              <ul className="space-y-3 text-ink-soft">
                {r.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed">
                    <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-rose" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          eyebrow="Selected projects"
          title={
            <>
              Stories told with <em className="text-rose">data</em>
            </>
          }
          aside="From viral proteins to executive dashboards. Same habit: check the data before trusting the chart."
        />
        <ul className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <li key={p.id} className={`reveal flex flex-col ${i === 0 ? "md:col-span-2 md:flex-row md:gap-10" : ""}`}>
              <div
                className={`overflow-hidden rounded-2xl border border-line ${i === 0 ? "md:w-1/2" : ""} aspect-[16/9]`}
              >
                <ProjectArt kind={p.art} />
              </div>
              <div className={`mt-6 flex gap-4 ${i === 0 ? "md:mt-0 md:w-1/2 md:self-center" : ""}`}>
                <span className="mt-2 font-mono text-xs text-ink-faint">0{i + 1}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-serif text-3xl leading-tight md:text-4xl">{p.title}</h3>
                    {p.badge && (
                      <span className="eyebrow rounded-full bg-mustard/25 px-3 py-1 text-[0.62rem] text-ink">
                        ★ {p.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs text-ink-faint">
                    {p.role}
                    {p.when ? ` · ${p.when}` : ""}
                  </p>
                  <p className="mt-4 leading-relaxed text-ink">{p.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-rose" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="eyebrow mt-5 text-ink-faint">{p.tags.join(" · ")}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="reveal mt-20">
          <p className="eyebrow mb-2 text-ink-faint">More from the archive</p>
          <ul className="divide-y divide-line border-y border-line">
            {moreProjects.map((m, i) => (
              <li key={m.title} className="grid gap-2 py-5 md:grid-cols-[3rem_16rem_1fr_auto] md:items-baseline md:gap-6">
                <span className="font-mono text-xs text-ink-faint">0{projects.length + i + 1}</span>
                <h3 className="font-serif text-2xl">{m.title}</h3>
                <p className="text-sm text-ink-soft">{m.summary}</p>
                <span className="eyebrow text-[0.62rem] text-ink-faint">{m.tags}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section id="toolkit" className="border-t border-line bg-paper-deep/60">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          eyebrow="Toolkit"
          title={
            <>
              What I <em className="text-rose">reach for</em>
            </>
          }
          aside="Currently: data strategy by day, a chapter (or five) by night."
        />
        <div className="reveal grid overflow-hidden rounded-2xl border border-line bg-card md:grid-cols-3">
          {toolkit.map((g, i) => (
            <div key={g.group} className={`p-6 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l" : ""}`}>
              <p className="eyebrow mb-4 text-ink-faint">{g.group}</p>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1.5 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="reveal mt-10">
          <p className="eyebrow mb-4 text-ink-faint">Footnotes & citations</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c, i) => (
              <li key={c} className="flex items-baseline gap-3">
                <sup className="font-mono text-xs text-rose">{i + 1}</sup>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function OffTheClock() {
  return (
    <section id="off-the-clock" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeader
          eyebrow="Off the clock"
          title={
            <>
              Books, cats, <em className="text-rose">repeat</em>
            </>
          }
          aside="Dashboards refreshed? Good. Then it's a blanket, a book, and ideally a cat."
        />
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <figure className="reveal flex flex-col justify-end overflow-hidden rounded-2xl border border-line bg-[#fbf7f0] lg:row-span-2">
            <ReadingNook />
          </figure>
          <article className="reveal rounded-2xl border border-line bg-card p-8">
            <h3 className="font-serif text-3xl">Always mid-chapter</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              There&rsquo;s always a book on the go: on the tram, before bed, &ldquo;just one more chapter&rdquo; at
              1&nbsp;a.m. Good stories and good analysis have a lot in common: you follow the evidence, and the best
              part is usually the twist in the data.
            </p>
            {currentlyReading.length > 0 && (
              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                <li className="eyebrow text-ink-faint">On the nightstand</li>
                {currentlyReading.map((b) => (
                  <li key={b.title} className="flex items-baseline">
                    <span className="font-serif text-xl italic">{b.title}</span>
                    <span className="leader" aria-hidden />
                    <span className="text-sm text-ink-soft">{b.author}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
          <article className="reveal rounded-2xl border border-line bg-card p-8">
            <h3 className="font-serif text-3xl">Certified cat person</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">
              Will stop mid-sentence for any cat, anywhere. Firm belief: every office needs one, if only for quality
              assurance. (Psst: the cats on this page are awake if you are. Try waving at the one on the bookshelf.)
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="border-t border-line bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1.3fr_1fr]">
        <div className="reveal">
          <p className="eyebrow mb-3 text-mustard">Contact</p>
          <h2 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-7xl">
            Let&rsquo;s talk <em className="text-rose-soft">data.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">
            A role, a project, a question about something here, or a book recommendation. My inbox is open.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-paper px-5 py-3 text-sm text-ink transition-colors hover:bg-rose-soft"
            >
              Email me →
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-paper/30 px-5 py-3 text-sm transition-colors hover:border-paper"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
        <dl className="reveal space-y-6 self-end font-mono text-sm">
          <div>
            <dt className="eyebrow text-paper/50">Based in</dt>
            <dd className="mt-1">{profile.location}</dd>
          </div>
          <div>
            <dt className="eyebrow text-paper/50">Email</dt>
            <dd className="mt-1 break-all">
              <a href={`mailto:${profile.email}`} className="underline decoration-paper/30 underline-offset-4 hover:decoration-paper">
                {profile.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-paper/50">Looking for</dt>
            <dd className="mt-1">Health data, clinical systems & BI analyst roles</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
