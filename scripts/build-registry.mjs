// Writes registry.json from the component files. Pass --check to fail when it is out of date.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"

import { brandColors, presets, toRegistryItem } from "../site/studio/theme.ts"

const repo = "Tiagochicoo/freeswankui"
const meta = JSON.parse(readFileSync("registry.meta.json", "utf8"))
const folders = { component: "components/swank", block: "components/swank/blocks", page: "components/swank/pages" }
const categories = {
  component: ["AI agents", "AI chat", "Inputs", "Data display", "Charts", "Navigation", "Feedback", "Cards", "Buttons", "Layout", "Canvas", "Marketing", "Text effects", "Backgrounds", "Images", "Cursors", "Motion"],
  page: ["Analytics", "Tables", "Workflows", "Collaboration", "Projects", "Calendars", "Inbox", "AI chat", "AI agents", "Settings", "Profiles", "Logins", "Onboarding"],
}
categories.block = ["Store", "Account", "Portfolio", ...categories.component]

const files = Object.entries(folders)
  .flatMap(([kind, folder]) => (existsSync(folder) ? readdirSync(folder) : []).filter((f) => f.endsWith(".tsx")).map((f) => ({ kind, path: `${folder}/${f}` })))
  .sort((a, b) => (a.path < b.path ? -1 : 1))

const items = files.map(({ kind, path }) => {
  const name = path.split("/").pop().replace(".tsx", "")
  const info = meta[name]
  if (!info) throw new Error(`Add "${name}" to registry.meta.json`)
  if (!categories[kind].includes(info.category)) throw new Error(`"${name}" needs one of these categories: ${categories[kind].join(", ")}`)
  if (kind !== "page" && !existsSync(`site/demos/${name}.tsx`)) throw new Error(`Add a demo at site/demos/${name}.tsx`)
  const source = readFileSync(path, "utf8")
  const imports = [...source.matchAll(/from "([^"]+)"/g)].map((m) => m[1])
  return {
    name,
    type: kind === "component" ? "registry:component" : "registry:block",
    title: info.title,
    description: info.description,
    categories: [info.category],
    dependencies: imports.includes("lucide-react") ? ["lucide-react"] : [],
    registryDependencies: [
      "utils",
      // The highlight colors. Without them brand-500 and the rest would mean nothing in a new project.
      ...(/\bbrand-\d/.test(source) ? [`${repo}/${brandColors.name}`] : []),
      ...imports.filter((i) => i.startsWith("@/components/swank/")).map((i) => `${repo}/${i.split("/").pop()}`),
    ],
    files: [{ path, type: "registry:component", target: path }],
  }
})

// Points at Tailwind's blue. The shadcn CLI leaves these alone when a theme has already set them.
items.push(brandColors, ...presets.map(({ id, name, about, theme }) => toRegistryItem(theme, { name: `theme-${id}`, title: `${name} theme`, description: about })))

const names = new Set(items.map((item) => item.name))
if (names.size !== items.length) throw new Error("Two files share a name")
for (const name of Object.keys(meta)) if (!names.has(name)) throw new Error(`No file for "${name}"`)

const output = JSON.stringify(
  { $schema: "https://ui.shadcn.com/schema/registry.json", name: "freeswankui", homepage: "https://tiagochicoo.github.io/freeswankui/", items },
  null,
  2
) + "\n"

if (process.argv.includes("--check")) {
  if (readFileSync("registry.json", "utf8") !== output) {
    console.error("registry.json is out of date. Run: npm run registry")
    process.exit(1)
  }
} else writeFileSync("registry.json", output)
console.log(`${items.length} items`)
