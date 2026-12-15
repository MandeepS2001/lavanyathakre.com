"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/site";
import { WalkingCat } from "./WalkingCat";

// Messages go to Lavanya's inbox through FormSubmit (no backend needed).
// The very first message sends her a one-time "activate this form" email.
const ENDPOINT = `https://formsubmit.co/ajax/${profile.email}`;

const TOPICS = ["Job opportunity", "Project or freelance", "Collaboration", "A book or cat rec", "Just saying hi"];

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-ink placeholder:text-ink-faint focus:border-rose focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-rose/25";

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [walking, setWalking] = useState(true);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_honey")) return; // bots fill the hidden field
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          topic,
          message: data.get("message"),
          _subject: `Portfolio: ${topic} from ${data.get("name")}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
      if (!res.ok || String(json.success) === "false") throw new Error("send failed");
      form.reset();
      setWalking(true);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[28rem] flex-col items-center justify-center text-center" role="status">
        <svg viewBox="0 0 240 110" aria-hidden className={`w-64 ${walking ? "is-walking" : ""}`}>
          <rect x="0" y="96" width="240" height="4" rx="2" fill="#221b26" fillOpacity="0.15" />
          <g className="deliver" onAnimationEnd={() => setWalking(false)}>
            <g transform="translate(60 28)">
              <WalkingCat />
              <g transform="translate(88 26) rotate(8)">
                <rect width="30" height="20" rx="2" fill="#fbf7f0" stroke="#221b26" strokeWidth="2" />
                <path d="M0 0 l15 11 l15 -11" fill="none" stroke="#221b26" strokeWidth="2" />
                <path d="M15 15 l-3 -3 a2 2 0 0 1 3 -2 a2 2 0 0 1 3 2 z" fill="#b0435a" />
              </g>
            </g>
          </g>
        </svg>
        <h3 className="mt-6 font-serif text-4xl">Delivered.</h3>
        <p className="mt-2 max-w-xs text-ink-soft">The cat&rsquo;s on it. Thanks for writing; I&rsquo;ll get back to you soon.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-ink/20 px-5 py-2.5 text-sm hover:border-rose hover:text-rose"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <fieldset>
        <legend className="eyebrow text-ink-faint">What&rsquo;s it about?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <label
              key={t}
              className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-rose/40 ${
                topic === t ? "border-rose bg-rose text-paper" : "border-ink/15 hover:border-rose hover:text-rose"
              }`}
            >
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-ink-faint">Name</span>
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow text-ink-faint">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow text-ink-faint">Message</span>
        <textarea name="message" required rows={5} className={`${field} resize-y`} placeholder="Say hello…" />
      </label>
      {/* honeypot: hidden from people, irresistible to bots */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-rose disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
        <p className="text-sm text-ink-soft">
          or email{" "}
          <a href={`mailto:${profile.email}`} className="underline decoration-ink/30 underline-offset-4 hover:text-rose">
            {profile.email}
          </a>
        </p>
      </div>
      <p aria-live="polite" className="text-sm text-rose">
        {status === "error" &&
          "Hmm, that didn't send. Mind trying again, or emailing me directly at the address above?"}
      </p>
    </form>
  );
}
