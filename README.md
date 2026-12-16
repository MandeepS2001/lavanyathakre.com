# lavanyathakre.com

Lavanya's personal portfolio: a paper-and-ink sister site to mandeepdang.com, built with
Next.js (App Router) and Tailwind CSS. Books and cats included.

## Editing content

Everything about Lavanya lives in **`src/content/site.ts`**: intro, story chapters, roles,
stats, projects, toolkit, certifications. Edit that file and the home page and `/resume`
both update.

- `currentlyReading`: add `{ title, author }` entries and a "On the nightstand" shelf
  appears in the *Off the clock* section. Leave it empty to hide it.
- The phone number is deliberately **not** on the site; the résumé page shows email and LinkedIn only.

## Pages

- `/`: hero (bookshelf-chart with a cat that wakes and watches the cursor), story chapters
  with a sticky storybook scene the cat walks through as you scroll, work, projects,
  toolkit, a reading-nook "off the clock" section and a link to the contact page.
- `/contact`: the contact page with the message form.
- `/resume`: a clean résumé built from the same content, with a **Save as PDF** button
  (print styles hide the site chrome).

## Contact form

The form on `/contact` posts to [Web3Forms](https://web3forms.com), which emails each message to
`lavanyathakre0218@gmail.com`. No backend needed.

1. Go to web3forms.com, enter `lavanyathakre0218@gmail.com` and get the access key they email.
2. Paste it into `contactFormKey` in `src/content/site.ts`. The key is meant to be public.

Until a key is set, the form falls back to [FormSubmit](https://formsubmit.co), which only
delivers after its one-time "Activate Form" email is clicked. A hidden honeypot field keeps most
bots out either way.

## Security

- **Headers** (`next.config.ts`): a Content Security Policy that only allows the site's own
  scripts, styles, fonts and images, and only lets the contact form talk to Web3Forms; no
  framing (clickjacking), `nosniff`, HSTS, a strict referrer policy, every unused browser
  feature (camera, mic, location…) switched off, and cross-origin isolation headers.
  Script chunks carry Subresource Integrity hashes. Inline scripts are allowed because the
  pages are static and Next.js inlines its page data; the site renders nothing a visitor
  types, so there is nowhere to inject one.
- **Contact form:** length limits, a hidden honeypot, submissions in the first 3 seconds
  ignored (bots), at most 3 sends per browser per hour, control characters stripped.
- **No secrets** in the repo. The Web3Forms key is public by design; her phone number is
  deliberately not on the site.
- **Dependabot** (`.github/dependabot.yml`) checks npm packages weekly.
- `/.well-known/security.txt` says where to report a problem.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Deployed on Vercel (project `lavanyathakre-com`); every push to `main` goes live at
https://lavanyathakre-com.vercel.app. The `lavanyathakre.com` domain is already attached
to the project; once it's registered, point its DNS at Vercel and switch `metadataBase`
in `src/app/layout.tsx` back to it.
