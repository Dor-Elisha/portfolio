# Portfolio

My personal site: projects, experience, studies and CV. Built with Next.js, TypeScript and Tailwind CSS, and rendered entirely at build time.

## Run it

Requires Node 22, and Google Chrome for the browser tests and the CV.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run build` | Production build |
| `npm test` | Unit tests (Vitest) |
| `npm run e2e` | Browser tests against a production build (Playwright) |
| `npm run lint`, `npm run typecheck` | Static checks |
| `npm run cv` | Regenerates the downloadable CV from the site's content |

## How it's organized

```text
content/<locale>/      All text and data, separate from the code
  projects/*.json      One file per project
src/app/[locale]/      Pages
src/components/        Feature components, with shared primitives in ui/
src/lib/content.ts     Reads and validates content
e2e/                   Browser tests
DESIGN.md              The visual language: color, type, layout and components
```

**Adding a project** takes one JSON file in `content/en/projects/`; its name becomes the URL. The file is validated during the build, which fails with the file and field name if something is wrong. Images go in `public/projects/<slug>/`. The project appears on the Projects page; the homepage selection is set in `src/app/[locale]/page.tsx`.

**Languages.** Every route lives under a locale and styles use logical directions, so a right-to-left language needs no layout changes. Adding one takes its content files, an entry in `src/lib/i18n.ts` (the type checker then points to the dictionaries to extend), a language switch in the header, and its own 404 text and CV file. A test keeps physical directions out of the styles.

**The CV** is printed from `/en/cv`, which uses the same content as the site, so the two can't drift apart as long as `npm run cv` runs after a content change.
