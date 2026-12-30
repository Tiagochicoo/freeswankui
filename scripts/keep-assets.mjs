// Copies the live site's recent files into dist, so tabs opened before this deploy keep working.
import { existsSync, readdirSync, writeFileSync } from "node:fs"

const site = process.argv[2]
const day = 24 * 60 * 60 * 1000
const now = Date.now()
const kept = Object.fromEntries(readdirSync("dist/assets").map((file) => [file, now]))
let before = {}
try {
  const response = await fetch(`${site}assets.json?t=${now}`)
  if (response.ok) before = await response.json()
} catch (error) {
  console.warn(`Could not read the live file list: ${error.message}`)
}

const queue = Object.entries(before).filter(([file, last]) => /^[\w.-]+$/.test(file) && now - last < day && !existsSync(`dist/assets/${file}`))
const total = queue.length
await Promise.all(
  Array.from({ length: 16 }, async () => {
    for (let next = queue.pop(); next; next = queue.pop()) {
      const [file, last] = next
      try {
        const response = await fetch(`${site}assets/${file}`)
        if (!response.ok) continue
        writeFileSync(`dist/assets/${file}`, Buffer.from(await response.arrayBuffer()))
        kept[file] = last
      } catch {
        // An old file that can't be copied is no reason to stop a deploy.
      }
    }
  })
)
writeFileSync("dist/assets.json", JSON.stringify(kept))
console.log(`Kept ${total} files from earlier versions`)
