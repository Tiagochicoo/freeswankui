/** Color math for the theme studio. Everything works on OKLCH, where equal steps look equal. */

export type Lch = { l: number; c: number; h: number }
type Rgb = [number, number, number]

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055)

function linearRgb({ l, c, h }: Lch): Rgb {
  const a = c * Math.cos((h * Math.PI) / 180)
  const b = c * Math.sin((h * Math.PI) / 180)
  const x = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const y = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const z = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
  return [
    4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
    -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
    -0.0041960863 * x - 0.7034186147 * y + 1.707614701 * z,
  ]
}

const fits = (color: Lch) => linearRgb(color).every((v) => v >= -0.0005 && v <= 1.0005)

/** Lowers the strength of a color until a screen can show it. Its lightness and hue stay. */
export function fit(color: Lch): Lch {
  if (fits(color)) return color
  let [low, high] = [0, color.c]
  for (let i = 0; i < 18; i++) {
    const middle = (low + high) / 2
    if (fits({ ...color, c: middle })) low = middle
    else high = middle
  }
  return { ...color, c: low }
}

export function parseHex(hex: string): Lch | undefined {
  const digits = /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim())?.[1]
  if (!digits) return undefined
  const full = digits.length === 3 ? [...digits].map((d) => d + d).join("") : digits
  const [r, g, b] = [0, 2, 4].map((at) => toLinear(parseInt(full.slice(at, at + 2), 16) / 255))
  const x = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const y = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const z = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const l = 0.2104542553 * x + 0.793617785 * y - 0.0040720468 * z
  const a = 1.9779984951 * x - 2.428592205 * y + 0.4505937099 * z
  const bb = 0.0259040371 * x + 0.7827717662 * y - 0.808675766 * z
  const c = Math.hypot(a, bb)
  return { l, c: c < 0.002 ? 0 : c, h: c < 0.002 ? 0 : ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360 }
}

export const toHex = (color: Lch) =>
  `#${linearRgb(fit(color)).map((v) => Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, "0")).join("")}`

/** Short enough to paste, and exact enough that no step is visible. */
export const toCss = (color: Lch) => {
  const { l, c, h } = fit(color)
  const round = (value: number, digits: number) => Number(value.toFixed(digits))
  return `oklch(${round(l, 3)} ${round(c, 3)} ${c < 0.0005 ? 0 : round(h, 1)})`
}

export const luminance = (color: Lch) => {
  const [r, g, b] = linearRgb(fit(color)).map((v) => Math.min(1, Math.max(0, v)))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** The WCAG contrast ratio, from 1 to 21. */
export function contrast(a: Lch, b: Lch) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

/** The same hue at the lightness that gives this luminance. */
export function atLuminance(color: Lch, target: number): Lch {
  let [low, high] = [0, 1]
  for (let i = 0; i < 22; i++) {
    const middle = (low + high) / 2
    if (luminance({ ...color, l: middle }) < target) low = middle
    else high = middle
  }
  return fit({ ...color, l: (low + high) / 2 })
}

/** Moves a color away from `against` until they reach `ratio`. Returns it unchanged when it already does. */
export function reach(color: Lch, against: Lch, ratio: number): Lch {
  if (contrast(color, against) >= ratio) return color
  const base = luminance(against)
  // A hair past the goal, so that rounding the color can't drop it below.
  const goal = ratio * 1.015
  return atLuminance(color, base > 0.18 ? (base + 0.05) / goal - 0.05 : (base + 0.05) * goal - 0.05)
}

export const hueGap = (a: number, b: number) => Math.abs(((a - b + 540) % 360) - 180)
