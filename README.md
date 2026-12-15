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
  toolkit, a reading-nook "off the clock" section, contact.
- `/resume`: a clean résumé built from the same content, with a **Save as PDF** button
  (print styles hide the site chrome).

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
