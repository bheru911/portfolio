# Portfolio site

A static site built with [Astro](https://astro.build) and TypeScript. There is no server, database, tracking or third-party request.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:4321/portfolio/.

## Change the content

| To change | Edit |
|---|---|
| Name, motto, intro, quote, contact details | `src/data/site.json` |
| Résumé | Save the PDF as `public/bheru-panwar-resume.pdf`. The links appear once it is there. |
| Portrait | Save a square picture as `public/photo.jpg`, `.png` or `.webp`. Until then the header shows initials. |
| Projects, results, certifications, journey, how I work | `src/data/story.ts`, with the project drawings in `src/components/Picture.astro` |
| Work items and the tools list | `src/data/work.ts`, with tool logos in `src/data/icons.ts` |
| Pipeline stages | `src/data/routes.ts` |
| Terminal commands | `src/scripts/terminal.ts` |
| Pages in the menu | `src/data/nav.ts` and `src/pages/` |
| Colours, sizes and layout | `src/styles/global.css` |

The terminal reads the same data as the pages, so a change shows up in both. Tool names must match between the work items, the tools list and the pipeline. The build stops and names the mismatch if they don't.

## Build it

```bash
npm run build
```

The finished site is in `dist/`, ready for any static host. The build stops if there are no contact details, if the email is a work address, or if a source file contains something that looks internal, such as an internal hostname, account ID or ticket number.

## Publish it

Every push to `main` builds the site and publishes it to https://bheru911.github.io/portfolio/, using `.github/workflows/deploy.yml`. A pull request only builds it.

This needs one setting in the GitHub repository: **Settings → Pages → Source → GitHub Actions**.

If the repository is renamed or the site gets its own domain, change `site` and `base` in `astro.config.mjs`. The picture shown when someone shares the link is `public/og.png`.
