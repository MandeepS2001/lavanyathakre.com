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

- `/`: hero (bookshelf-chart with a sleeping cat), story chapters, work, projects, toolkit,
  off the clock, contact.
- `/resume`: a clean résumé built from the same content, with a **Save as PDF** button
  (print styles hide the site chrome).

## Run locally

```bash
npm install
npm run dev
```

## Deploy

It's a fully static Next.js site, so importing the repo into Vercel works with no settings.
Point the `lavanyathakre.com` domain at the project afterwards.
