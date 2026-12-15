import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.firstName} ${profile.lastName}: roles, projects, collaborations or a good book.`,
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="contact" className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div className="reveal flex flex-col">
            <p className="eyebrow mb-3 text-mustard">Contact</p>
            <h1 className="font-serif text-6xl leading-[0.95] tracking-tight md:text-7xl">
              Let&rsquo;s talk <em className="text-rose-soft">data.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/75">
              A role, a project, a question about something here, or a book recommendation. Send a note and it lands
              straight in my inbox.
            </p>
            <dl className="mt-10 grid gap-6 font-mono text-sm sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <dt className="eyebrow text-paper/50">Based in</dt>
                <dd className="mt-1">{profile.location}</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/50">Looking for</dt>
                <dd className="mt-1">Health data, clinical systems & BI analyst roles</dd>
              </div>
              <div>
                <dt className="eyebrow text-paper/50">Elsewhere</dt>
                <dd className="mt-1">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-paper/30 underline-offset-4 hover:decoration-paper"
                  >
                    LinkedIn ↗
                  </a>
                </dd>
              </div>
            </dl>
            <MailboxCat />
          </div>
          <div className="reveal rounded-3xl bg-paper p-6 text-ink shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)] md:p-9">
            <ContactForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

// A cat sitting in an open mailbox, waiting for your message.
function MailboxCat() {
  return (
    <svg aria-hidden viewBox="0 0 220 150" className="mt-auto hidden w-52 pt-10 lg:block">
      <rect x="96" y="92" width="10" height="58" fill="#5b5160" />
      <path d="M40 60 a34 34 0 0 1 68 0 v40 h-68 z" fill="#b0435a" />
      <path d="M108 60 a34 34 0 0 1 68 0 v40 h-68 z" fill="#8e3a4e" />
      <rect x="40" y="96" width="136" height="6" fill="#8e3a4e" />
      <line x1="150" y1="40" x2="150" y2="10" stroke="#f5efe4" strokeWidth="3" />
      <path d="M150 10 h22 v12 h-22 z" fill="#d9a441" />
      <polygon points="58,40 62,16 76,32" fill="#f5efe4" />
      <polygon points="84,32 98,16 102,40" fill="#f5efe4" />
      <ellipse cx="80" cy="50" rx="24" ry="20" fill="#f5efe4" />
      <ellipse cx="72" cy="48" rx="3.5" ry="4.2" fill="#d9a441" />
      <ellipse cx="88" cy="48" rx="3.5" ry="4.2" fill="#d9a441" />
      <ellipse cx="72" cy="48" rx="1.2" ry="3.4" fill="#221b26" />
      <ellipse cx="88" cy="48" rx="1.2" ry="3.4" fill="#221b26" />
      <polygon points="77.5,55 82.5,55 80,58" fill="#b0435a" />
      <ellipse cx="64" cy="66" rx="8" ry="5" fill="#f5efe4" />
      <ellipse cx="96" cy="66" rx="8" ry="5" fill="#f5efe4" />
      <rect x="40" y="66" width="68" height="34" fill="#b0435a" />
    </svg>
  );
}
