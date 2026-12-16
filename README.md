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

## Fonts and icons

- IBM Plex Sans and IBM Plex Mono (SIL Open Font License) are self-hosted. They come from the `@fontsource` packages and are copied into the build by Astro's font API (`fonts` in `astro.config.mjs`), so builds need no network access.
- `public/favicon.svg` is the source of the CL mark (it adapts to dark mode). `favicon.ico` (16 and 32 px) and `apple-touch-icon.png` (180 px) are rendered from it; regenerate them if the mark changes.

## Continuous integration

Every pull request and every push to `main` runs [`.github/workflows/ci.yml`](./.github/workflows/ci.yml): Biome lint and format check, then type-check and build.

## License

[MIT](./LICENSE.md)
