import { atLuminance, contrast, hueGap, luminance, parseHex, reach, toCss, toHex, type Lch } from "./color.ts"

/**
 * A theme is a handful of choices. Every CSS variable is worked out from them, so a theme fits in a link,
 * and text stays readable whatever someone picks.
 */
export type Theme = {
  /** Buttons and checked boxes. A hex color, or "ink" for black that turns white in the dark. */
  main: string
  /** Links, charts, switches and selections. A hex color, or "main" for the same as the buttons. */
  accent: string
  gray: GrayId
  page: PageId
  /** Corner size in rem. */
  radius: number
  font: FontId
  /** For page titles. "same" uses the text font. */
  title: FontId | "same"
}

export const grays = {
  neutral: { label: "Neutral", hue: 0, amount: 0 },
  stone: { label: "Stone", hue: 65, amount: 0.75 },
  sage: { label: "Sage", hue: 150, amount: 0.8 },
  slate: { label: "Slate", hue: 255, amount: 1.1 },
  mauve: { label: "Mauve", hue: 325, amount: 0.8 },
  match: { label: "Match the button color", hue: 0, amount: 1 },
}
export type GrayId = keyof typeof grays

/** How much of the gray's tint reaches the page. Values are lightness in light and dark, then the strength of the tint. */
export const pages = {
  plain: { label: "Plain", tint: [0.4, 0.5], light: { page: 1, card: 1, side: 0.985, quiet: 0.97, line: 0.922 }, dark: { page: 0.145, card: 0.185, pop: 0.205, side: 0.17, quiet: 0.269 } },
  soft: { label: "Soft", tint: [0.5, 1], light: { page: 0.988, card: 1, side: 0.975, quiet: 0.957, line: 0.908 }, dark: { page: 0.168, card: 0.208, pop: 0.228, side: 0.19, quiet: 0.285 } },
  rich: { label: "Rich", tint: [1.35, 1.7], light: { page: 0.966, card: 0.99, side: 0.95, quiet: 0.932, line: 0.88 }, dark: { page: 0.205, card: 0.245, pop: 0.262, side: 0.225, quiet: 0.315 } },
}
export type PageId = keyof typeof pages

type Font = { label: string; family: string; kind: "sans-serif" | "serif" | "monospace" }
const font = (label: string, kind: Font["kind"] = "sans-serif"): Font => ({ label, family: `${label} Variable`, kind })
/** Free fonts from Fontsource. The key is the end of the package name. */
export const fonts = {
  geist: font("Geist"),
  inter: font("Inter"),
  figtree: font("Figtree"),
  manrope: font("Manrope"),
  "dm-sans": font("DM Sans"),
  outfit: font("Outfit"),
  "plus-jakarta-sans": font("Plus Jakarta Sans"),
  "instrument-sans": font("Instrument Sans"),
  "hanken-grotesk": font("Hanken Grotesk"),
  "space-grotesk": font("Space Grotesk"),
  "bricolage-grotesque": font("Bricolage Grotesque"),
  nunito: font("Nunito"),
  fraunces: font("Fraunces", "serif"),
  newsreader: font("Newsreader", "serif"),
  lora: font("Lora", "serif"),
  "playfair-display": font("Playfair Display", "serif"),
  "jetbrains-mono": font("JetBrains Mono", "monospace"),
}
export type FontId = keyof typeof fonts
export const packageOf = (id: FontId) => `@fontsource-variable/${id}`
const stack = (id: FontId) => `"${fonts[id].family}", ${fonts[id].kind}`

export type Preset = { id: string; name: string; about: string; theme: Theme }
const preset = (id: string, name: string, about: string, main: string, accent: string, gray: GrayId, page: PageId, radius: number, text: FontId, title: Theme["title"] = "same"): Preset =>
  ({ id, name, about, theme: { main, accent, gray, page, radius, font: text, title } })

export const presets = [
  preset("ink", "Ink", "Black buttons, blue highlights and clean white pages. This is how the library looks out of the box.", "ink", "#2b7fff", "neutral", "plain", 0.625, "geist"),
  preset("moss", "Moss", "Deep green on soft, slightly green grays.", "#2c6e49", "#2f9e62", "sage", "soft", 0.75, "figtree"),
  preset("clay", "Clay", "Baked orange on warm paper, with a soft serif for titles.", "#b04a26", "#cf6a3c", "stone", "rich", 0.5, "instrument-sans", "fraunces"),
  preset("royal", "Royal", "A strong blue with crisp, small corners.", "#2447d6", "#3d6bff", "slate", "plain", 0.375, "inter"),
  preset("plum", "Plum", "Violet with large, friendly corners.", "#7038d4", "#9155f0", "mauve", "soft", 1, "plus-jakarta-sans"),
  preset("signal", "Signal", "Black with orange highlights and square corners.", "ink", "#ff5a1f", "neutral", "plain", 0, "space-grotesk"),
  preset("tide", "Tide", "Deep sea teal on cool grays.", "#0e6377", "#1295ab", "slate", "soft", 0.625, "manrope"),
  preset("rosewood", "Rosewood", "Dark rose on tinted paper, with titles like a magazine.", "#a02650", "#d1467a", "mauve", "rich", 0.875, "dm-sans", "newsreader"),
  preset("citrus", "Citrus", "Warm grays with a sharp yellow-green for highlights.", "ink", "#93b800", "stone", "soft", 0.875, "bricolage-grotesque"),
  preset("console", "Console", "Monospace text and green highlights, like a terminal.", "ink", "#1fae5b", "neutral", "plain", 0.25, "jetbrains-mono"),
]

const white: Lch = { l: 1, c: 0, h: 0 }
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const
/** Tailwind's blue. The components were drawn with it, so a new highlight color copies how light each step is. */
const blue: Lch[] = [
  [0.97, 0.014, 254.6], [0.932, 0.032, 255.6], [0.882, 0.059, 254.1], [0.809, 0.105, 251.8], [0.707, 0.165, 254.6], [0.623, 0.214, 259.8],
  [0.546, 0.245, 262.9], [0.488, 0.243, 264.4], [0.424, 0.199, 265.6], [0.379, 0.146, 265.5], [0.282, 0.091, 267.9],
].map(([l, c, h]) => ({ l, c, h }))

/** Dark yellow turns to mud, so it leans to orange, the way Tailwind's own yellow does. */
const lean = (color: Lch, by: number): Lch => (color.h > 60 && color.h < 112 ? { ...color, h: color.h - by * Math.min(1, (color.h - 60) / 25) } : color)

/** Eleven steps with the contrast of Tailwind's blue, in the hue and strength of `color`. */
export function brandScale(color: Lch): Lch[] {
  const strength = Math.min(1.1, color.c / 0.19)
  return blue.map((step, i) => {
    return atLuminance({ l: 0.5, c: step.c * strength, h: lean(color, Math.max(0, i - 4) * 5).h }, luminance(step))
  })
}

/** Chart colors after the first. They stay clear of the highlight color and of each other. */
function chartColors(accent: Lch): Lch[] {
  const choices: Lch[] = [[0.704, 0.14, 182.5], [0.606, 0.25, 292.7], [0.769, 0.188, 70.1], [0.645, 0.246, 16.4], [0.623, 0.214, 259.8], [0.7, 0.18, 145], [0.68, 0.24, 335]]
    .map(([l, c, h]) => ({ l, c, h }))
  const picked: Lch[] = []
  for (const gap of [40, 25, 0]) {
    for (const choice of choices) {
      if (picked.length < 4 && !picked.includes(choice) && (accent.c < 0.03 || hueGap(choice.h, accent.h) >= gap) && picked.every((p) => hueGap(p.h, choice.h) >= gap)) picked.push(choice)
    }
  }
  return picked
}

type Mode = "light" | "dark"
export type Check = { label: string; ratio: number; text: string; back: string }
export type Built = {
  light: Record<string, string>
  dark: Record<string, string>
  /** Hex colors for swatches. */
  swatch: Record<Mode, { page: string; card: string; line: string; text: string; main: string; onMain: string; accent: string }>
  /** Set when the button color had to move to stay visible. */
  moved: Partial<Record<Mode, string>>
  checks: Record<Mode, Check[]>
}

const ink = { light: { l: 0.205, c: 0, h: 0 }, dark: { l: 0.922, c: 0, h: 0 } }

export function build(theme: Theme): Built {
  const picked = theme.main === "ink" ? undefined : parseHex(theme.main)
  const accent = (theme.accent === "main" ? picked : parseHex(theme.accent)) ?? (theme.accent === "main" ? ink.light : blue[5])
  const gray = grays[theme.gray]
  const look = pages[theme.page]
  const source = picked && picked.c > 0.02 ? picked : accent
  const hue = theme.gray === "match" ? source.h : gray.hue
  const amount = theme.gray === "match" && source.c < 0.02 ? 0 : gray.amount
  const brand = brandScale(accent)
  const charts = chartColors(accent)

  const shared: Record<string, string> = Object.fromEntries(steps.map((step, i) => [`brand-${step}`, toCss(brand[i])]))
  charts.forEach((color, i) => (shared[`series-${i + 2}`] = toCss(color)))

  const built = {} as Built
  built.swatch = {} as Built["swatch"]
  built.checks = {} as Built["checks"]
  built.moved = {}

  for (const mode of ["light", "dark"] as const) {
    const light = mode === "light"
    const tint = look.tint[light ? 0 : 1] * amount * 0.0125
    const tone = (l: number, more = 1): Lch => ({ l, c: tint * more, h: hue })
    const page = tone(look[mode].page)
    const card = tone(look[mode].card, light ? 0.6 : 1)
    const pop = light ? card : tone(look.dark.pop)
    const side = tone(look[mode].side, 1.15)
    const quiet = tone(look[mode].quiet, 1.3)
    const text = tone(light ? 0.145 + (theme.page === "rich" ? 0.05 : 0) : 0.985, light ? 1.4 : 0.35)
    // Gray text has to work on the page and on filled boxes, which are the harder case.
    const quietText = reach(tone(light ? 0.51 : 0.708, 1.5), quiet, 4.6)
    const line = light ? toCss(tone(look.light.line, 1.5)) : "oklch(1 0 0 / 12%)"

    const wanted = picked ?? { ...ink[mode], c: tint, h: hue }
    // The label carries the contrast. This only keeps the shape of a button from melting into the page.
    const main = reach(light && contrast(wanted, page) < 2 ? lean(wanted, 8) : wanted, light ? page : card, light ? 2 : 2.6)
    if (picked && toHex(main) !== toHex(picked)) built.moved[mode] = toHex(main)
    const [pale, deep]: Lch[] = [{ l: 0.985, c: 0, h: 0 }, { l: 0.18, c: Math.min(0.03, main.c * 0.2), h: main.h }]
    const onMain = contrast(pale, main) >= 4.5 ? pale : contrast(deep, main) >= 4.5 ? deep : contrast(white, main) > contrast({ l: 0, c: 0, h: 0 }, main) ? white : { l: 0, c: 0, h: 0 }
    const ring = brand[light ? 5 : 4]

    built[mode] = {
      background: toCss(page),
      foreground: toCss(text),
      card: toCss(card),
      "card-foreground": toCss(text),
      popover: toCss(pop),
      "popover-foreground": toCss(text),
      primary: toCss(main),
      "primary-foreground": toCss(onMain),
      secondary: toCss(quiet),
      "secondary-foreground": toCss(text),
      muted: toCss(quiet),
      "muted-foreground": toCss(quietText),
      accent: toCss(quiet),
      "accent-foreground": toCss(text),
      destructive: light ? "oklch(0.577 0.245 27.3)" : "oklch(0.704 0.191 22.2)",
      border: line,
      input: light ? line : "oklch(1 0 0 / 15%)",
      ring: toCss(ring),
      "chart-1": toCss(brand[5]),
      ...Object.fromEntries(charts.map((color, i) => [`chart-${i + 2}`, toCss(color)])),
      sidebar: toCss(side),
      "sidebar-foreground": toCss(text),
      "sidebar-primary": toCss(main),
      "sidebar-primary-foreground": toCss(onMain),
      "sidebar-accent": toCss(quiet),
      "sidebar-accent-foreground": toCss(text),
      "sidebar-border": line,
      "sidebar-ring": toCss(ring),
      ...(light && { radius: `${theme.radius}rem`, ...shared }),
    }
    built.swatch[mode] = {
      page: toHex(page),
      card: toHex(card),
      line: light ? toHex(tone(look.light.line, 1.5)) : toHex(tone(look.dark.quiet + 0.04, 1)),
      text: toHex(text),
      main: toHex(main),
      onMain: toHex(onMain),
      accent: toHex(brand[light ? 6 : 5]),
    }
    const highlight = brand[light ? 6 : 4]
    built.checks[mode] = [
      { label: "Text", ratio: contrast(text, page), text: toHex(text), back: toHex(page) },
      { label: "Quiet text", ratio: contrast(quietText, quiet), text: toHex(quietText), back: toHex(quiet) },
      { label: "Buttons", ratio: contrast(onMain, main), text: toHex(onMain), back: toHex(main) },
      { label: "Highlights", ratio: contrast(highlight, light ? page : card), text: toHex(highlight), back: toHex(light ? page : card) },
    ]
  }
  return built
}

const used = (theme: Theme): FontId[] => [...new Set([theme.font, ...(theme.title === "same" ? [] : [theme.title])])]
export const packagesFor = (theme: Theme) => used(theme).map(packageOf)

const lines = (values: Record<string, string>, indent = "  ") => Object.entries(values).map(([name, value]) => `${indent}--${name}: ${value};`).join("\n")

/** Variables that a stock project does not have yet, so Tailwind has to hear about them. */
const names = (theme: Theme, withFonts: boolean) => ({
  ...Object.fromEntries(steps.map((step) => [`color-brand-${step}`, `var(--brand-${step})`])),
  ...(withFonts && { "font-sans": stack(theme.font), "font-heading": theme.title === "same" ? "var(--font-sans)" : stack(theme.title) }),
})

/** For the end of a project's CSS file. Later rules win, so nothing has to be removed first. */
export function toPaste(theme: Theme, withFonts = true) {
  const { light, dark } = build(theme)
  return `:root {
${lines(light)}
}

.dark {
${lines(dark)}
}

@theme inline {
${lines(names(theme, withFonts))}
}${withFonts ? `

@layer base {
  html {
    font-family: ${stack(theme.font)};
  }${theme.title === "same" ? "" : `
  h1, h2 {
    font-family: ${stack(theme.title)};
  }`}
}` : ""}`
}
export const importsFor = (theme: Theme) => packagesFor(theme).map((name) => `@import "${name}";`).join("\n")

/** What the shadcn CLI installs. */
export function toRegistryItem(theme: Theme, info: { name: string; title?: string; description?: string }, withFonts = true) {
  const { light, dark } = build(theme)
  return {
    ...info,
    type: "registry:theme",
    dependencies: withFonts ? packagesFor(theme) : [],
    cssVars: { ...(withFonts && { theme: { "font-sans": stack(theme.font), "font-heading": theme.title === "same" ? "var(--font-sans)" : stack(theme.title) } }), light, dark },
    ...(withFonts && {
      css: {
        ...Object.fromEntries(packagesFor(theme).map((name) => [`@import "${name}"`, {}])),
        ...(theme.title !== "same" && { "@layer base": { "h1, h2": { "font-family": "var(--font-heading)" } } }),
      },
    }),
  }
}

/** Every item that uses the highlight color brings this along. A theme that is already installed wins over it. */
export const brandColors = {
  name: "brand-colors",
  type: "registry:theme",
  title: "Brand colors",
  description: "The highlight color of every component, in eleven steps. It starts as Tailwind's blue.",
  dependencies: [],
  cssVars: { light: Object.fromEntries(steps.map((step) => [`brand-${step}`, `var(--color-blue-${step})`])) },
}

/** For this site, which reads its fonts from two variables. */
export function toSiteCss(theme: Theme) {
  const { light, dark } = build(theme)
  // `html` in front makes these win over the site's own values, wherever the style sheet lands.
  return `html:root{${lines({ ...light, "font-text": `"${fonts[theme.font].family}"`, "font-title": theme.title === "same" ? "var(--font-text)" : `"${fonts[theme.title].family}"` }, "")}}html.dark{${lines(dark, "")}}`
}

const has = <T extends object>(list: T, key: string | null): key is Extract<keyof T, string> => key !== null && Object.hasOwn(list, key)
const color = (value: string | null, word: string) => (value === word ? word : value && parseHex(value) ? `#${value.replace("#", "").toLowerCase()}` : undefined)

/** Reads a theme from a link. Anything missing or wrong falls back to the first starting theme. */
export function fromParams(params: URLSearchParams): Theme {
  const base = presets[0].theme
  const [gray, page, text, title, radius] = ["gray", "page", "font", "title", "radius"].map((name) => params.get(name))
  const size = radius ? Number(radius) : NaN
  return {
    main: color(params.get("main"), "ink") ?? base.main,
    accent: color(params.get("accent"), "main") ?? base.accent,
    gray: has(grays, gray) ? gray : base.gray,
    page: has(pages, page) ? page : base.page,
    radius: size >= 0 && size <= 1.25 ? size : base.radius,
    font: has(fonts, text) ? text : base.font,
    title: title === "same" || has(fonts, title) ? title : base.title,
  }
}
export const toParams = (theme: Theme): Record<string, string> => ({
  main: theme.main.replace("#", ""),
  accent: theme.accent.replace("#", ""),
  gray: theme.gray,
  page: theme.page,
  radius: String(theme.radius),
  font: theme.font,
  title: theme.title,
})
export const sameTheme = (a: Theme, b: Theme) => JSON.stringify(toParams(a)) === JSON.stringify(toParams(b))
export const presetOf = (theme: Theme) => presets.find((entry) => sameTheme(entry.theme, theme))
