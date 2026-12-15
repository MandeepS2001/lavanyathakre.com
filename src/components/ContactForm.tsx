"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { profile } from "@/content/site";
import { WalkingCat } from "./WalkingCat";

// Messages go to Lavanya's inbox through Web3Forms (no backend needed) once
// profile.contactFormKey is set. Until then the form falls back to FormSubmit,
// which only delivers after its one-time "Activate Form" email is clicked.
const USE_WEB3FORMS = profile.contactFormKey !== "";
const ENDPOINT = USE_WEB3FORMS
  ? "https://api.web3forms.com/submit"
  : `https://formsubmit.co/ajax/${profile.email}`;

const TOPICS = ["Job opportunity", "Project or freelance", "Collaboration", "A book or cat rec", "Just saying hi"];

type Status = "idle" | "sending" | "sent" | "error" | "inactive" | "limited";

const NAME_MAX = 100;
const EMAIL_MAX = 254;
const MESSAGE_MAX = 5000;
// Gentle flood control: at most this many sends per browser per hour.
const SENDS_PER_HOUR = 3;
const SENT_LOG = "contact-sent-at";

// Strip line breaks and other control characters (no header tricks in the subject).
const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "")
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .trim()
    .slice(0, max);

function recentSends(): number[] {
  try {
    const hourAgo = Date.now() - 3600_000;
    const log = JSON.parse(window.localStorage.getItem(SENT_LOG) ?? "[]");
    return Array.isArray(log) ? log.filter((t): t is number => typeof t === "number" && t > hourAgo) : [];
  } catch {
    return [];
  }
}

const field =
  "mt-2 w-full rounded-xl border border-ink/15 bg-card px-4 py-3 text-ink placeholder:text-ink-faint focus:border-rose focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-rose/25";

export function ContactForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [walking, setWalking] = useState(true);

  const [slow, setSlow] = useState(false);
  const [mailto, setMailto] = useState(`mailto:${profile.email}`);
  // Bots tend to submit the instant the page loads; people take a few seconds.
  const shownAt = useRef(0);
  useEffect(() => {
    shownAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return; // bots fill the hidden field
    if (Date.now() - shownAt.current < 3000) return;
    if (recentSends().length >= SENDS_PER_HOUR) {
      setStatus("limited");
      return;
    }
    const name = clean(data.get("name"), NAME_MAX);
    // Keep the message's own line breaks; just cap its length.
    const message = String(data.get("message") ?? "").trim().slice(0, MESSAGE_MAX);
    const subject = `Portfolio: ${topic} from ${name}`;
    // If the relay fails, offer the same message pre-filled in their own email app.
    setMailto(
      `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
    );
    setStatus("sending");
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), 5000);
    const controller = new AbortController();
    const giveUp = setTimeout(() => controller.abort(), USE_WEB3FORMS ? 30000 : 90000);
    try {
      const email = clean(data.get("email"), EMAIL_MAX);
      // Sent as a plain form post (not JSON) so the browser skips the extra
      // CORS preflight round trip.
      const fields: Record<string, string> = USE_WEB3FORMS
        ? {
            access_key: profile.contactFormKey,
            subject,
            from_name: "Lavanya's portfolio",
            name,
            email,
            topic,
            message,
            botcheck: "",
          }
        : { name, email, topic, message, _subject: subject, _template: "table", _captcha: "false" };
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new URLSearchParams(fields),
        signal: controller.signal,
      });
      const json = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      // Until Lavanya clicks FormSubmit's one-time "Activate Form" email, every
      // send comes back with success "false" and a message about activation.
      if (!USE_WEB3FORMS && /activat/i.test(json.message ?? "")) {
        setStatus("inactive");
        return;
      }
      if (!res.ok || String(json.success) === "false") throw new Error("send failed");
      try {
        window.localStorage.setItem(SENT_LOG, JSON.stringify([...recentSends(), Date.now()]));
      } catch {
        // storage unavailable (private mode): skip the counter
      }
      form.reset();
      setWalking(true);
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(giveUp);
      setSlow(false);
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
          <input name="name" required maxLength={NAME_MAX} autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="eyebrow text-ink-faint">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={EMAIL_MAX}
            autoComplete="email"
            className={field}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow text-ink-faint">Message</span>
        <textarea
          name="message"
          required
          maxLength={MESSAGE_MAX}
          rows={5}
          className={`${field} resize-y`}
          placeholder="Say hello…"
        />
      </label>
      {/* honeypot: hidden from people, irresistible to bots */}
      <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-rose disabled:opacity-60"
        >
          {status === "sending" ? (slow ? "Still sending…" : "Sending…") : "Send message →"}
        </button>
        <p className="text-sm text-ink-soft">
          or email{" "}
          <a href={`mailto:${profile.email}`} className="underline decoration-ink/30 underline-offset-4 hover:text-rose">
            {profile.email}
          </a>
        </p>
      </div>
      <p aria-live="polite" className="min-h-5 text-sm">
        {status === "sending" && slow && (
          <span className="text-ink-soft">The mail service is a little slow today. Hang tight, the cat&rsquo;s walking it over.</span>
        )}
        {status === "inactive" && (
          <span className="text-rose">
            The inbox isn&rsquo;t switched on just yet, so this one didn&rsquo;t land. Please{" "}
            <a href={mailto} className="font-medium underline underline-offset-4">
              send it from your email app
            </a>{" "}
            for now.
          </span>
        )}
        {status === "limited" && (
          <span className="text-rose">
            That&rsquo;s a few messages in a short while. Give it a bit, or{" "}
            <a href={`mailto:${profile.email}`} className="font-medium underline underline-offset-4">
              email me directly
            </a>
            .
          </span>
        )}
        {status === "error" && (
          <span className="text-rose">
            Hmm, that didn&rsquo;t go through. Your message is still here:{" "}
            <a href={mailto} className="font-medium underline underline-offset-4">
              send it from your email app instead
            </a>{" "}
            or try again.
          </span>
        )}
      </p>
    </form>
  );
}
