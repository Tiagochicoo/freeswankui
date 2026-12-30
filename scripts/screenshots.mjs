// Captures the README images from the built site. Run `npm run build` first.
// Needs Playwright: npm i --no-save playwright && npx playwright install chromium
import { mkdirSync } from "node:fs"
import { chromium } from "playwright"
import { preview } from "vite"

const pages = ["finance-overview", "audit-log", "agent-chat"]
const components = ["app-shell", "data-table", "bar-chart", "stat-card", "agent-steps", "agent-question", "prompt-composer", "badge"]
mkdirSync("docs", { recursive: true })
const server = await preview({ preview: { port: 4179 } })
const url = "http://localhost:4179/"
const browser = await chromium.launch()

await Promise.all(
  ["light", "dark"].map(async (theme) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, colorScheme: theme, reducedMotion: "reduce" })
    const page = await context.newPage()
    for (const name of pages) {
      await page.goto(`${url}?p=${name}#/preview/${name}?theme=${theme}`)
      await page.locator("main h1, main form").first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(500)
      await page.screenshot({ path: `docs/${name}-${theme}.png` })
    }
    await page.goto(`${url}#/components`)
    await page.locator("article iframe").nth(2).waitFor()
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `docs/library-${theme}.png` })
    await page.goto(`${url}?p=docs#/components/badge`)
    await page.getByRole("heading", { name: "Usage" }).waitFor()
    await page.waitForTimeout(600)
    await page.screenshot({ path: `docs/item-${theme}.png` })
    await page.goto(`${url}?p=starter#/live/saas-starter/dashboard?demo=1&bare=1&theme=${theme}`)
    await page.getByRole("heading", { name: "Hello, Ana" }).waitFor()
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `docs/saas-starter-${theme}.png` })
    for (const name of components) {
      // The app shell shows its sidebar from 1024px.
      await page.setViewportSize(name === "app-shell" ? { width: 1080, height: 400 } : { width: 810, height: 432 })
      await page.goto(`${url}?p=${name}#/preview/${name}?theme=${theme}`)
      await page.locator("#root > div > *").first().waitFor()
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(500)
      await page.screenshot({ path: `docs/${name}-${theme}.png` })
    }
    await context.close()
  })
)
await browser.close()
await server.close()
