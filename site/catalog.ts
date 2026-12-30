import * as React from "react"

import meta from "@/registry.meta.json"
import registry from "@/registry.json"
import type { Doc } from "./doc-types"

export type Kind = "page" | "block" | "component"

export type Item = {
  name: string
  title: string
  description: string
  category: string
  /** The demo needs more than about 480px of width. */
  wide: boolean
  kind: Kind
  /** Where the file goes in a project. */
  path: string
  source: () => Promise<string>
}

const sources = import.meta.glob<string>("../components/swank/**/*.tsx", { query: "?raw", import: "default" })
const pageModules = import.meta.glob<Record<string, React.ComponentType>>("../components/swank/pages/*.tsx")
const demoModules = import.meta.glob<{ default: React.ComponentType }>("./demos/*.tsx")

const nameOf = (path: string) => path.split("/").pop()!.replace(".tsx", "")
const pascal = (name: string) => name.replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase())

const info = meta as Record<string, { title: string; description: string; category: string; wide?: boolean }>

/** Every item in the registry. Files and registry.meta.json are the only source. */
export const items: Item[] = Object.entries(sources)
  .filter(([path]) => info[nameOf(path)])
  .map(([path, source]) => {
    const name = nameOf(path)
    const kind: Kind = path.includes("/pages/") ? "page" : path.includes("/blocks/") ? "block" : "component"
    return { name, kind, source, path: path.replace("../", ""), ...info[name], wide: kind === "page" || Boolean(info[name].wide) }
  })
  .sort((a, b) => a.title.localeCompare(b.title))

export const find = (name: string) => items.find((item) => item.name === name)

export const pages: Record<string, React.ComponentType> = Object.fromEntries(
  Object.entries(pageModules).map(([path, load]) => {
    const name = nameOf(path)
    return [name, React.lazy(async () => ({ default: (await load())[pascal(name)] }))]
  })
)

export const demos: Record<string, React.ComponentType> = Object.fromEntries(
  Object.entries(demoModules).map(([path, load]) => [nameOf(path), React.lazy(load)])
)

const demoSources = import.meta.glob<string>("./demos/*.tsx", { query: "?raw", import: "default" })
export const demoSource = (name: string) => demoSources[`./demos/${name}.tsx`]

const docs = import.meta.glob<{ default: Doc }>("./docs/*.ts")
export const loadDoc = async (name: string): Promise<Doc> => (await docs[`./docs/${name}.ts`]?.())?.default ?? {}

const exampleModules = import.meta.glob<{ default: React.ComponentType }>("./examples/*/*.tsx")
const exampleSources = import.meta.glob<string>("./examples/*/*.tsx", { query: "?raw", import: "default" })
export const examples = Object.fromEntries(
  Object.entries(exampleModules).map(([path, load]) => [path.slice("./examples/".length, -".tsx".length), { Example: React.lazy(load), source: exampleSources[path] }])
)

const uses = Object.fromEntries(
  registry.items.map((item) => [item.name, item.registryDependencies.filter((d) => d.includes("/")).map((d) => d.split("/").pop()!)])
)
const present = (list: (Item | undefined)[]) => list.filter((item): item is Item => Boolean(item))
export const usedBy = (name: string) => items.filter((item) => uses[item.name]?.includes(name))
export const partsOf = (name: string) => present((uses[name] ?? []).map(find))

/** Every item needed for a manual install, dependencies first. */
export function withParts(name: string, seen = new Set<string>()): Item[] {
  if (seen.has(name)) return []
  seen.add(name)
  return present([...(uses[name] ?? []).flatMap((part) => withParts(part, seen)), find(name)])
}

export const packagesOf = (name: string) => [
  ...new Set(withParts(name).flatMap((item) => registry.items.find((entry) => entry.name === item.name)?.dependencies ?? [])),
]
