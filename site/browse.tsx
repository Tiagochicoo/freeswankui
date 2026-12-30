import * as React from "react"
import { AppWindow, Box, LayoutGrid, LayoutTemplate, Search, X, type LucideIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"
import { items, type Item, type Kind } from "./catalog"
import { setParams } from "./router"
import { ItemCard, LinkButton, Logo, repo, ThemeButton } from "./ui"

const kinds: { kind: Kind; label: string; icon: LucideIcon }[] = [
  { kind: "page", label: "Pages", icon: AppWindow },
  { kind: "block", label: "Blocks", icon: LayoutTemplate },
  { kind: "component", label: "Components", icon: Box },
]
const present = kinds.filter(({ kind }) => items.some((item) => item.kind === kind))
const categoriesOf = (list: Item[]) => [...new Set(list.map((item) => item.category))].sort()
const everything = "All categories"

function search(list: Item[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list
    .map((item) => {
      const title = item.title.toLowerCase()
      const text = `${title} ${item.name} ${item.category} ${item.kind} ${item.description}`.toLowerCase()
      return { item, hit: words.every((word) => text.includes(word)), rank: words.every((word) => title.includes(word)) ? 0 : 1 }
    })
    .filter((result) => result.hit)
    .sort((a, b) => a.rank - b.rank)
    .map((result) => result.item)
}

const link = (kind?: string, category?: string) => {
  const query = new URLSearchParams({ ...(kind && { kind }), ...(category && { category }) }).toString()
  return `#/components${query ? `?${query}` : ""}`
}

const rowStyle = "flex h-8 items-center gap-2.5 rounded-lg px-2 text-[13px] outline-none transition-colors hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

/** The frame around the browse and item pages. */
export function LibraryShell({ kind, category, current, children }: { kind?: string; category?: string; current?: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-sidebar lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh flex-col lg:flex">
        <div className="px-4 pt-5 pb-4 text-sm">
          <Logo />
        </div>
        <nav aria-label="Library" className="min-h-0 flex-1 overflow-y-auto px-2.5 pb-6">
          <a href={link()} aria-current={!kind && !category && !current ? "page" : undefined} className={cn(rowStyle, !kind && !category && !current ? "bg-foreground/7 font-medium" : "text-foreground/75")}>
            <LayoutGrid aria-hidden className="size-4 text-muted-foreground" />
            Everything
            <span className="ml-auto text-xs text-muted-foreground tabular-nums">{items.length}</span>
          </a>
          {present.map(({ kind: k, label, icon: Icon }) => {
            const list = items.filter((item) => item.kind === k)
            return (
              <div key={k} className="mt-4">
                <a href={link(k)} aria-current={kind === k && !category && !current ? "page" : undefined} className={cn(rowStyle, "font-medium", kind === k && !category && !current && "bg-foreground/7")}>
                  <Icon aria-hidden className="size-4 text-muted-foreground" />
                  {label}
                  <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">{list.length}</span>
                </a>
                <ul className="mt-0.5 ml-4 border-l border-border pl-2">
                  {categoriesOf(list).map((c) => {
                    const open = kind === k && category === c
                    const inside = list.filter((item) => item.category === c)
                    return (
                      <li key={c}>
                        <a href={link(k, c)} aria-current={open && !current ? "page" : undefined} className={cn(rowStyle, open ? "font-medium" : "text-muted-foreground", open && !current && "bg-foreground/7")}>
                          {c}
                          <span className="ml-auto text-xs font-normal text-muted-foreground tabular-nums">{inside.length}</span>
                        </a>
                        {open && (
                          <ul className="mb-1 ml-2">
                            {inside.map((item) => (
                              <li key={item.name}>
                                <a
                                  href={`#/components/${item.name}`}
                                  aria-current={item.name === current ? "page" : undefined}
                                  className={cn(rowStyle, "h-7", item.name === current ? "bg-foreground/7 font-medium" : "text-muted-foreground")}
                                >
                                  <span className="truncate">{item.title}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>
      </aside>
      <div className="min-w-0 bg-background lg:my-2 lg:mr-2 lg:rounded-2xl lg:ring-1 lg:ring-border/70">
        <div className="flex h-14 items-center justify-between px-4 text-sm lg:hidden">
          <Logo />
          <div className="flex items-center gap-1">
            <LinkButton look="quiet" href={`https://github.com/${repo}`} className="max-sm:hidden">GitHub</LinkButton>
            <ThemeButton />
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export function SearchBox({ value, onChange, className }: { value: string; onChange: (value: string) => void; className?: string }) {
  const input = React.useRef<HTMLInputElement>(null)
  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as Element).closest?.("input, textarea, [contenteditable]")
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        input.current?.focus()
        input.current?.select()
      }
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [])
  return (
    <div className={cn("flex h-9 items-center gap-2 rounded-xl bg-background px-3 ring-1 ring-border focus-within:ring-2 focus-within:ring-ring dark:bg-input/30", className)}>
      <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
      <input
        ref={input}
        value={value}
        aria-label="Search the library"
        placeholder={`Search ${items.length} items`}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => event.key === "Escape" && onChange("")}
        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      {value ? (
        <button type="button" aria-label="Clear search" onClick={() => onChange("")} className="rounded text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          <X aria-hidden className="size-4" />
        </button>
      ) : (
        <kbd aria-hidden className="rounded-md bg-muted px-1.5 font-mono text-[11px] leading-5 text-muted-foreground">/</kbd>
      )}
    </div>
  )
}

export function Browse({ params }: { params: URLSearchParams }) {
  const kind = present.find((k) => k.kind === params.get("kind"))?.kind
  const category = params.get("category") ?? undefined
  const query = params.get("q") ?? ""
  const pool = items.filter((item) => !kind || item.kind === kind)
  const results = search(pool.filter((item) => !category || item.category === category), query)
  const heading = category ?? kinds.find((k) => k.kind === kind)?.label ?? "Everything in the library"
  const groups = present.map((group) => ({ ...group, list: results.filter((item) => item.kind === group.kind) })).filter((group) => group.list.length)
  const single = Boolean(kind || query)

  return (
    <LibraryShell kind={kind} category={category}>
      <div className="px-4 pt-6 sm:px-6 lg:pt-12">
        <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{heading}</h1>
        <p className="mt-2 text-muted-foreground">Live previews, light and dark. Copy the command and the code is yours.</p>
      </div>
      <div className="sticky top-0 z-20 mt-6 flex flex-wrap items-center gap-2 bg-background/85 px-4 py-3 backdrop-blur-md sm:px-6 lg:rounded-t-2xl">
        <SearchBox value={query} onChange={(q) => setParams({ q })} className="w-full sm:w-64" />
        <SegmentedControl
          label="Type"
          value={kind ?? "all"}
          onValueChange={(value) => setParams({ kind: value === "all" ? undefined : value, category: undefined })}
          options={[{ value: "all", label: "All" }, ...present.map((k) => ({ value: k.kind, label: k.label }))]}
        />
        <MenuSelect
          label="Category"
          options={[everything, ...categoriesOf(pool)]}
          value={category ?? everything}
          onValueChange={(value) => setParams({ category: value === everything ? undefined : value })}
        />
        <div className="ml-auto hidden items-center gap-1 lg:flex">
          <LinkButton look="quiet" href={`https://github.com/${repo}`}>GitHub</LinkButton>
          <ThemeButton />
        </div>
      </div>
      <p role="status" className="sr-only">{results.length} results</p>
      <div className="space-y-12 px-4 pt-3 pb-16 sm:px-6">
        {single ? (
          <Grid list={results} />
        ) : (
          groups.map((group) => (
            <section key={group.kind} aria-labelledby={`group-${group.kind}`}>
              <h2 id={`group-${group.kind}`} className="mb-4 text-sm font-medium">
                {group.label} <span className="ml-1 text-muted-foreground tabular-nums">{group.list.length}</span>
              </h2>
              <Grid list={group.list} />
            </section>
          ))
        )}
        {results.length === 0 && (
          <div className="flex flex-col items-center py-24 text-center">
            <p className="font-medium">No matches</p>
            <p className="mt-1 text-sm text-muted-foreground">Try another word, or look through everything.</p>
            <SwankButton className="mt-4" onClick={() => setParams({ q: undefined, kind: undefined, category: undefined })}>Show everything</SwankButton>
          </div>
        )}
      </div>
    </LibraryShell>
  )
}

function Grid({ list }: { list: Item[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((item) => (
        <ItemCard key={item.name} item={item} />
      ))}
    </div>
  )
}
