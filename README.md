# Personal Portfolio Site

Source for [devcavin.vercel.app](https://devcavin.vercel.app), the personal site of Cavin.

Built with [Astro](https://astro.build) as a static site: every page is plain HTML at build time, and JavaScript is added only where a page needs it.

## Requirements

- Node.js 24 (see `.nvmrc`)

## Commands

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm install`     | Install dependencies                           |
| `npm run dev`     | Start the dev server at `localhost:4321`       |
| `npm run check`   | Type-check `.astro` and TypeScript files       |
| `npm run lint`    | Lint and check formatting with Biome           |
| `npm run format`  | Apply Biome formatting and safe lint fixes     |
| `npm run build`   | Type-check, then build the site into `dist/`   |
| `npm run preview` | Serve the built `dist/` locally                |

## Content

Site content lives in `src/content/` and is checked against the schemas in `src/content.config.ts` on every build. A missing field, a wrong status or a malformed date fails the build with a message naming the file.

| What | Where | Notes |
| --- | --- | --- |
| Projects | `src/content/projects/*.md` | One file per project. `featured: true` puts it under Selected work; `order` sets its position and must be unique. `caseStudy: true` publishes the Markdown body at `/projects/<file name>`. Every project is listed at `/projects`. |
| Experience | `src/content/experience.yaml` | Dates as `YYYY-MM`; leave out `end` for an ongoing role. Education is listed after work. |
| Writing | `src/content/writing.yaml` | A post appears only once it has a `url`. |

Pages read content through the helpers in `src/lib/content.ts`, never with `getCollection` directly, so sorting and filtering rules live in one place.

## SEO

Every page gets a canonical URL, Open Graph and X card tags from `src/components/Seo.astro`. The build also produces `sitemap-index.xml` (via `@astrojs/sitemap`), `robots.txt` and a `404.html` that Vercel serves for unknown paths.

## Fonts and icons

- IBM Plex Sans and IBM Plex Mono (SIL Open Font License) are self-hosted. They come from the `@fontsource` packages and are copied into the build by Astro's font API (`fonts` in `astro.config.mjs`), so builds need no network access.
- `public/og.png` (1200 × 630) is the link preview image used by Open Graph and X cards. Its source is `design/og.svg`, with text drawn as outlines; regenerate the PNG if it changes.
- `public/favicon.svg` is the source of the CL mark (it adapts to dark mode). `favicon.ico` (16 and 32 px) and `apple-touch-icon.png` (180 px) are rendered from it; regenerate them if the mark changes.

## Continuous integration

Every pull request and every push to `main` runs [`.github/workflows/ci.yml`](./.github/workflows/ci.yml): Biome lint and format check, then type-check and build.

## License

[MIT](./LICENSE.md)
