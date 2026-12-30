// Writes registry.json from the component files. Pass --check to fail when it is out of date.
import { readFileSync, readdirSync, writeFileSync } from "node:fs"

const repo = "Tiagochicoo/freeswankui"
const meta = JSON.parse(readFileSync("registry.meta.json", "utf8"))
const files = [
  ...readdirSync("components/swank").filter((f) => f.endsWith(".tsx")).map((f) => `components/swank/${f}`),
  ...readdirSync("components/swank/pages").map((f) => `components/swank/pages/${f}`),
].sort()

const items = files.map((path) => {
  const name = path.split("/").pop().replace(".tsx", "")
  const info = meta[name]
  if (!info) throw new Error(`Add "${name}" to registry.meta.json`)
  const source = readFileSync(path, "utf8")
  const imports = [...source.matchAll(/from "([^"]+)"/g)].map((m) => m[1])
  const page = path.includes("/pages/")
  return {
    name,
    type: page ? "registry:block" : "registry:component",
    title: info.title,
    description: info.description,
    dependencies: imports.includes("lucide-react") ? ["lucide-react"] : [],
    registryDependencies: [
      "utils",
      ...imports.filter((i) => i.startsWith("@/components/swank/")).map((i) => `${repo}/${i.split("/").pop()}`),
    ],
    files: [{ path, type: "registry:component", target: path }],
  }
})

for (const name of Object.keys(meta)) if (!items.some((item) => item.name === name)) throw new Error(`No file for "${name}"`)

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
