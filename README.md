# Personal Portfolio Site

Source for [devcavin.vercel.app](https://devcavin.vercel.app), the personal site of Cavin.

Built with [Astro](https://astro.build) as a static site: every page is plain HTML at build time, and JavaScript is added only where a page needs it.

## Requirements

- Node.js 22.23.4 or newer (see `.nvmrc`)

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

## Continuous integration

Every pull request and every push to `main` runs [`.github/workflows/ci.yml`](./.github/workflows/ci.yml): Biome lint and format check, then type-check and build.

## License

[MIT](./LICENSE.md)
