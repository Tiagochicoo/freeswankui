import * as React from "react"

import { Palette } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"
import { items, sections } from "./catalog"
import { setParams } from "./router"
import { PageTitle, search } from "./shell"
import { useSiteTheme } from "./site-theme"
import { ItemCard, LinkButton } from "./ui"

function Chip({ active, count, className, ...props }: React.ComponentProps<"button"> & { active: boolean; count: number }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
        active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground",
        className
      )}
      {...props}
    >
      {props.children}
      <span className="text-xs font-normal tabular-nums opacity-70">{count}</span>
    </button>
  )
}

/** Every item with a live preview. The filters live in the address, so a filtered view can be shared. */
export function Browse({ params }: { params: URLSearchParams }) {
  const section = sections.find((s) => s.id === params.get("section"))
  const category = section?.categories.find((c) => c === params.get("category"))
  const query = params.get("q") ?? ""
  const theme = useSiteTheme()
  const groups = (section ? [section] : sections)
    .map((s) => ({ ...s, items: search(s.items.filter((item) => !category || item.category === category), query) }))
    .filter((s) => s.items.length > 0)

  return (
    <div className="pt-8 pb-24 lg:pt-10">
      <PageTitle title={section?.label ?? "Components"} action={<LinkButton href={theme ? `#/studio?${theme.query}` : "#/studio"} className="mt-1"><Palette aria-hidden className="size-3.5" /> {theme ? "Edit the theme" : "Try a theme"}</LinkButton>}>Everything you can add to your project, with live previews in light and dark.</PageTitle>
      <div className="mb-8 space-y-2">
        <input
          type="search"
          value={query}
          aria-label="Filter the list"
          placeholder={`Filter ${section?.items.length ?? items.length} items`}
          onChange={(event) => setParams({ q: event.target.value })}
          className="mb-3 h-9 w-full rounded-lg bg-background px-3 text-[13px] shadow-xs ring-1 ring-border outline-none ring-inset placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring sm:max-w-sm dark:bg-input/30"
        />
        <div role="group" aria-label="Section" className="flex flex-wrap gap-1.5">
          <Chip active={!section} count={items.length} onClick={() => setParams({ section: undefined, category: undefined })}>All</Chip>
          {sections.map((s) => (
            <Chip key={s.id} active={s === section} count={s.items.length} onClick={() => setParams({ section: s.id, category: undefined })}>{s.label}</Chip>
          ))}
        </div>
        {section && section.categories.length > 1 && (
          <div role="group" aria-label="Category" className="flex flex-wrap gap-1.5">
            {section.categories.map((c) => (
              <Chip
                key={c}
                active={c === category}
                count={section.items.filter((item) => item.category === c).length}
                className="h-7 px-2.5 text-xs"
                onClick={() => setParams({ category: c === category ? undefined : c })}
              >
                {c}
              </Chip>
            ))}
          </div>
        )}
      </div>
      <p role="status" className="sr-only">{groups.reduce((sum, group) => sum + group.items.length, 0)} results</p>
      <div className="space-y-12">
        {groups.map((group) => (
          <section key={group.id} aria-labelledby={`group-${group.id}`}>
            <h2 id={`group-${group.id}`} className="mb-4 text-lg font-semibold tracking-[-0.02em]">
              {group.label} <span className="ml-1 text-sm font-normal text-muted-foreground tabular-nums">{group.items.length}</span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {group.items.map((item) => <ItemCard key={item.name} item={item} />)}
            </div>
          </section>
        ))}
      </div>
      {groups.length === 0 && (
        <div className="flex flex-col items-center py-24 text-center">
          <p className="font-medium">No matches</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another word, or look through everything.</p>
          <SwankButton className="mt-4" onClick={() => setParams({ q: undefined, section: undefined, category: undefined })}>Show everything</SwankButton>
        </div>
      )}
    </div>
  )
}
