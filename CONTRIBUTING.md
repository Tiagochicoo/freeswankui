# Contributing

```bash
npm install
npm run dev
```

## Add a component

1. Write the code:
   - a component goes in `components/swank/<name>.tsx`
   - a section-sized block goes in `components/swank/blocks/<name>.tsx`
   - a full page goes in `components/swank/pages/<name>.tsx` and exports a component named after the file, so `audit-log.tsx` exports `AuditLog`
2. Add its title, description and category to `registry.meta.json`. Add `"wide": true` if its demo needs more than about 480px.
3. For components and blocks, add a demo with a default export at `site/demos/<name>.tsx`.
4. Optional: write its docs in `site/docs/<name>.ts` and add examples in `site/examples/<name>/`. `badge` shows the format.
5. Run `npm run registry` to update `registry.json`, then `npm run build`.

The demo site picks up new items on its own. The folder and the category decide the sidebar section: Pages, Blocks, AI, Components, Canvas, Charts, Effects or Backgrounds. A new category goes in the list in `scripts/build-registry.mjs`, and in `sectionList` in `site/catalog.ts` if it belongs outside Components.

Each item shows its demo in a small card, on the grid and when you point at its name in the sidebar. If it shows little until someone opens it, like a menu or a dialog, add it to `site/stage.tsx`. `npm run previews` finds previews that are blank, broken or cut off. Follow it with `chromium` and the names of the items you changed, after a build and `npm i --no-save playwright`. The "Check previews" workflow checks everything in Chromium and Safari's engine, and only runs when you start it from the Actions tab.

Commit, then run `npm run check` before you push. It runs what the deploy runs, and catches files you forgot to commit.

## Rules

- Write it yourself. Don't copy code, text, images or logos from paid or closed libraries.
- Use the shadcn/ui color tokens, and check it in light and dark.
- Follow the theme. Use `brand-500` and its other steps for highlights, never `blue-500`. Use `rounded-sm` to `rounded-4xl` for corners, never a fixed size. To check, open the theme studio, pick a square theme with a red highlight and press "Try on this site".
- Make it work with a keyboard and at phone width.
- Avoid new packages.

## Add a starting theme

Add it to `presets` in `site/studio/theme.ts` and run `npm run registry`. It appears in the studio, and installs as `theme-<id>`.

## Change a starter app

A starter is a set of connected pages. The screens are in `components/saas` and `lib/saas`, and know nothing about a framework: they get their addresses from `Nav`. The routes for each framework are in `starters/`. `starters/starters.json` lists them, and `npm run registry` turns each into an item to install. Before you publish a change, install it in a new Next.js and a new Vite project and run a production build in both. The site is stricter in some ways and looser in others, so it does not find everything.

## Update the README images

```bash
npm install --no-save playwright && npx playwright install chromium
npm run build && node scripts/screenshots.mjs
```
