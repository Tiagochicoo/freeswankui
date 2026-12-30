import * as React from "react"

import meta from "@/registry.meta.json"

export type Kind = "page" | "block" | "component"

export type Item = {
  name: string
  title: string
  description: string
  category: string
  /** The demo needs more than about 480px of width. */
  wide: boolean
  kind: Kind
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
    return { name, kind, source, ...info[name], wide: kind === "page" || Boolean(info[name].wide) }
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
