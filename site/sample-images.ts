/** Small landscapes drawn in code, so the demos need no photos. */
const scenes = [
  ["Dunes at dusk", "#fed7aa", "#f97316", "#7c2d12", "#fff7ed"],
  ["Lake in the morning", "#bae6fd", "#0ea5e9", "#0c4a6e", "#fef9c3"],
  ["Pine valley", "#d9f99d", "#16a34a", "#14532d", "#fefce8"],
  ["Violet ridge", "#e9d5ff", "#8b5cf6", "#3b0764", "#fce7f3"],
  ["Red canyon", "#fecdd3", "#e11d48", "#4c0519", "#ffedd5"],
  ["Winter pass", "#f1f5f9", "#94a3b8", "#1e293b", "#ffffff"],
  ["Golden fields", "#fef08a", "#eab308", "#713f12", "#ffffff"],
  ["Night bay", "#6366f1", "#312e81", "#0f0a2e", "#fde68a"],
] as const

function draw([, sky, middle, dark, sun]: (typeof scenes)[number], seed: number) {
  const ridge = (base: number, height: number, layer: number) => {
    const points = Array.from({ length: 33 }, (_, i) => {
      const y = base - Math.abs(Math.sin(i * 0.41 + seed * 2.1 + layer * 1.7) + 0.5 * Math.sin(i * 0.97 + seed + layer * 3.1)) * height
      return `${i * 25},${y.toFixed(1)}`
    })
    return `0,1000 ${points.join(" ")} 800,1000`
  }
  const mix = (share: number) => `color-mix(in oklab, ${dark} ${share}%, ${middle})`
  const layers = [0, 25, 55, 80, 100].map((share, i) => `<polygon points="${ridge(560 + i * 85, 150 - i * 20, i)}" style="fill:${mix(share)}"/>`)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="${middle}"/><stop offset=".6" stop-color="${sky}"/></linearGradient></defs><rect width="800" height="1000" fill="url(#s)"/><circle cx="${220 + ((seed * 137) % 380)}" cy="${250 + ((seed * 71) % 160)}" r="${64 + (seed % 3) * 18}" fill="${sun}"/>${layers.join("")}</svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

export const images = scenes.map((scene, i) => ({ src: draw(scene, i + 1), alt: scene[0] as string }))
