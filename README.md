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

The form on the home page posts to [FormSubmit](https://formsubmit.co), which emails each
message to `lavanyathakre0218@gmail.com` (the `email` in `src/content/site.ts`). No backend or
API key needed. **The very first message triggers a one-time "activate your form" email to
that inbox: click the link in it, and every message after that is delivered.** A hidden
honeypot field keeps most bots out.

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
