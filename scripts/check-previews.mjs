// Points at every item in the sidebar of the built site and looks at the preview that opens.
// Fails when one is blank, broken or cut off. Run `npm run build` first.
// Usage: node scripts/check-previews.mjs [chromium|webkit|firefox] [item...]
import { mkdirSync, writeFileSync } from "node:fs"
import playwright from "playwright"
import { preview } from "vite"

const [engine = "chromium", ...only] = process.argv.slice(2)
const server = await preview({ preview: { port: Number(process.env.PORT ?? 4178), strictPort: true } })
const browser = await playwright[engine].launch()
const failures = []
const [shard, shards] = (process.env.SHARD ?? "1/1").split("/").map(Number)
/** Pages per theme. */
const workers = Number(process.env.WORKERS ?? 2)

/** Runs in the page. Says what is wrong with the shape of the open preview. */
function inspect(name) {
  const card = document.querySelector("[data-hover-preview]")
  if (card?.dataset.hoverPreview !== name) return "did not open"
  const box = [...card.querySelectorAll(".fade-in")].at(-1)
  const frame = box.querySelector("iframe")
  const text = box.innerText + (frame?.contentDocument?.body?.innerText ?? "")
  if (/could not load/.test(text)) return "crashed"
  if (frame) return getComputedStyle(frame).opacity === "1" ? "" : "never finished loading"
  const edge = box.getBoundingClientRect()
  let over = 0
  // Only counts what can be seen, so parts hidden by their own container don't matter.
  const visit = (node, clip) => {
    for (const child of node.children) {
      const style = getComputedStyle(child)
      if (style.visibility === "hidden" || style.opacity === "0" || style.clipPath === "inset(50%)") continue
      const rect = child.getBoundingClientRect()
      const seen = { left: Math.max(rect.left, clip.left), right: Math.min(rect.right, clip.right), top: Math.max(rect.top, clip.top), bottom: Math.min(rect.bottom, clip.bottom) }
      const visible = seen.right > seen.left && seen.bottom > seen.top
      if (visible) over = Math.max(over, edge.left - seen.left, seen.right - edge.right, edge.top - seen.top, seen.bottom - edge.bottom)
      if (visible || style.overflow === "visible") visit(child, style.overflow === "visible" ? clip : seen)
    }
  }
  visit(box.querySelector("[inert] > div"), { left: -1e9, right: 1e9, top: -1e9, bottom: 1e9 })
  return over > 6 ? `cut off by ${Math.round(over)}px` : ""
}

/** Share of the picture that differs from its corner color. */
const ink = (page, image) =>
  page.evaluate(async (data) => {
    const picture = await createImageBitmap(await (await fetch(data)).blob())
    const canvas = new OffscreenCanvas(picture.width, picture.height)
    const context = canvas.getContext("2d")
    context.drawImage(picture, 0, 0)
    const { data: px } = context.getImageData(4, 4, picture.width - 8, picture.height - 8)
    const start = (Math.floor(picture.height / 2) * (picture.width - 8) + 2) * 4
    let marks = 0
    for (let i = 0; i < px.length; i += 4) if (Math.abs(px[i] - px[start]) + Math.abs(px[i + 1] - px[start + 1]) + Math.abs(px[i + 2] - px[start + 2]) > 24) marks++
    return marks / (px.length / 4)
  }, `data:image/png;base64,${image.toString("base64")}`)

async function run(theme, part) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: theme })
  let errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  await page.goto(`http://localhost:${process.env.PORT ?? 4178}/#/docs/theming`)
  const links = page.locator("aside a[data-preview]")
  await links.first().waitFor()
  const names = await links.evaluateAll((all) => all.map((link) => link.dataset.preview))
  for (const [i, name] of names.entries()) {
    if (i % shards !== shard - 1 || Math.floor(i / shards) % workers !== part || (only.length && !only.includes(name))) continue
    let problem
    let image
    // Some effects start empty, so a preview gets three looks before it counts as blank.
    for (const wait of [900, 1500, 3000]) {
      errors = []
      await links.nth(i).scrollIntoViewIfNeeded()
      await links.nth(i).hover()
      await page.waitForTimeout(wait)
      problem = await page.evaluate(inspect, name)
      const box = page.locator("[data-hover-preview] .fade-in").last()
      if (problem !== "did not open") {
        image = await box.screenshot()
        if (!problem && (await ink(page, image)) < 0.0015) problem = "blank"
      }
      if (errors.length) problem = `error: ${errors[0]}`
      if (!problem) break
    }
    if (!problem) continue
    const failure = `${name} (${theme}): ${problem}`
    failures.push(failure)
    console.log(process.env.GITHUB_ACTIONS ? `::error title=${engine} preview::${failure}` : failure)
    mkdirSync("preview-failures", { recursive: true })
    if (image) writeFileSync(`preview-failures/${name}-${theme}.png`, image)
  }
  await page.close()
  return names.length
}

const parts = Array.from({ length: workers }, (_, part) => part)
const [count] = await Promise.all(["light", "dark"].flatMap((theme) => parts.map((part) => run(theme, part))))
await browser.close()
await server.close()
console.log(`${count} items on the site, shard ${shard}/${shards}, ${engine}: ${failures.length} problems`)
process.exit(failures.length ? 1 : 0)
