# Contributing

```bash
npm install
npm run dev
```

## Add a component

1. Create `components/swank/<name>.tsx`. A full page goes in `components/swank/pages/`.
2. Add its title and description to `registry.meta.json`.
3. Add a demo to `site/demos.tsx`.
4. Run `npm run registry` to update `registry.json`, then `npm run build`.

## Rules

- Write it yourself. Don't copy code, text, images or logos from paid or closed libraries.
- Use the shadcn/ui color tokens, and check it in light and dark.
- Make it work with a keyboard and at phone width.
- Avoid new packages.

## Update the README images

```bash
npm install --no-save playwright && npx playwright install chromium
npm run build && node scripts/screenshots.mjs
```
