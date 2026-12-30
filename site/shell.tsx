import * as React from "react"
import { Bot, BriefcaseBusiness, ChartColumn, Component, Frame, LayoutGrid, LayoutTemplate, Menu, PanelsTopLeft, Search, WandSparkles, Waves, X, type LucideIcon } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"
import { find, items, sectionOf, sections, type Item, type Section as ItemSection } from "./catalog"
import { HoverPreview } from "./hover-preview"
import { setParams } from "./router"
import { setSiteTheme, useSiteTheme } from "./site-theme"
import { LinkButton, Logo, repo, ThemeButton } from "./ui"

const icons: Record<string, LucideIcon> = {
  pages: PanelsTopLeft,
  blocks: LayoutTemplate,
  ai: Bot,
  components: Component,
  industries: BriefcaseBusiness,
  canvas: Frame,
  charts: ChartColumn,
  effects: WandSparkles,
  backgrounds: Waves,
}

const guides = [
  { title: "Installation", href: "#/docs/installation" },
  { title: "Theming", href: "#/docs/theming" },
  { title: "Theme studio", href: "#/studio" },
  { title: "SaaS starter app", href: "#/starters/saas-starter" },
  { title: "All components", href: "#/components" },
]

export function search(list: Item[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!words.length) return list
  return list
    .map((item) => {
      const title = item.title.toLowerCase()
      const text = `${title} ${item.name} ${item.category} ${item.kind} ${item.description}`.toLowerCase()
      return { item, hit: words.every((word) => text.includes(word)), rank: title.startsWith(words[0]) ? 0 : words.every((word) => title.includes(word)) ? 1 : 2 }
    })
    .filter((result) => result.hit)
    .sort((a, b) => a.rank - b.rank)
    .map((result) => result.item)
}

/** One button per section. Picking one leaves only that section in the list. */
function SectionTabs({ value, onValueChange }: { value?: string; onValueChange: (value?: string) => void }) {
  const tabs = [{ id: undefined, label: "Everything", count: items.length, Icon: LayoutGrid }, ...sections.map((s) => ({ id: s.id, label: s.label, count: s.items.length, Icon: icons[s.id] ?? Component }))]
  return (
    <div role="group" aria-label="Show in the list" className="flex rounded-xl bg-muted p-1">
      {tabs.map(({ id, label, count, Icon }) => (
        <button
          key={label}
          type="button"
          aria-label={`${label}, ${count}`}
          aria-pressed={id === value}
          title={`${label} (${count})`}
          onClick={() => onValueChange(id)}
          className={cn(
            "flex h-7 min-w-0 flex-1 items-center justify-center rounded-lg outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
            id === value ? "bg-background text-foreground shadow-xs dark:bg-accent" : "text-muted-foreground"
          )}
        >
          <Icon aria-hidden className="size-3.5" />
        </button>
      ))}
    </div>
  )
}

/** Splits a section by category, unless that would leave groups of one or two. */
function groupsOf(section: ItemSection) {
  if (!section.grouped && (section.categories.length < 2 || section.items.length < section.categories.length * 3)) return [{ label: undefined, items: section.items }]
  return section.categories.map((label) => ({ label, items: section.items.filter((item) => item.category === label) }))
}

function Navigation({ current, section }: { current: string; section?: string }) {
  const link = (href: string, title: string, preview?: string) => (
    <li key={href} className="relative">
      <a
        href={href}
        data-preview={preview}
        aria-current={href === current ? "page" : undefined}
        className={cn(
          "-ml-2.5 flex h-8 w-fit max-w-full items-center rounded-lg px-2.5 text-[13px] font-medium outline-none transition-colors after:absolute after:inset-0 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
          href === current ? "bg-muted text-foreground" : "text-muted-foreground"
        )}
      >
        <span className="truncate">{title}</span>
      </a>
    </li>
  )
  return (
    <nav aria-label="Docs" className="space-y-5">
      <div>
        <h2 className="pb-1.5 text-[13px] font-semibold">Get started</h2>
        <ul>{guides.map((guide) => link(guide.href, guide.title))}</ul>
      </div>
      {sections.filter((s) => !section || s.id === section).map((s) => (
        <section key={s.id} aria-label={s.label} className="border-t border-border/70 pt-5">
          <h2 className="flex items-baseline gap-1.5 pb-1.5 text-[13px] font-semibold">
            {s.label} <span className="text-xs font-normal text-muted-foreground tabular-nums">{s.items.length}</span>
          </h2>
          {groupsOf(s).map((group) => (
            <div key={group.label ?? ""} className="not-first-of-type:pt-3">
              {group.label && <h3 className="pt-1 pb-1 text-xs text-muted-foreground/80">{group.label}</h3>}
              <ul>{group.items.map((item) => link(`#/components/${item.name}`, item.title, item.name))}</ul>
            </div>
          ))}
        </section>
      ))}
    </nav>
  )
}

function SearchDialog() {
  const id = React.useId()
  const dialog = React.useRef<HTMLDialogElement>(null)
  const [query, setQuery] = React.useState("")
  const [cursor, setCursor] = React.useState(0)
  const results = search(items, query)
  const guideHits = guides.filter((guide) => query && guide.title.toLowerCase().includes(query.toLowerCase()))
  const rows = [...guideHits.map((g) => ({ title: g.title, detail: "Guide", href: g.href })), ...results.map((i) => ({ title: i.title, detail: i.category, href: `#/components/${i.name}` }))]

  const open = React.useCallback(() => {
    setQuery("")
    setCursor(0)
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as Element).closest?.("input, textarea, [contenteditable]")
      if ((event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        open()
      }
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [open])

  React.useEffect(() => {
    document.getElementById(`${id}-${cursor}`)?.scrollIntoView({ block: "nearest" })
  }, [id, cursor])

  const move = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") setCursor(Math.min(rows.length - 1, cursor + 1))
    else if (event.key === "ArrowUp") setCursor(Math.max(0, cursor - 1))
    else if (event.key === "Enter") document.getElementById(`${id}-${cursor}`)?.click()
    else return
    event.preventDefault()
  }

  return (
    <>
      <button
        type="button"
        aria-label="Search the docs"
        onClick={open}
        className="flex h-8 items-center gap-2 rounded-lg bg-muted px-2.5 text-[13px] text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:w-52"
      >
        <Search aria-hidden className="size-3.5" />
        <span className="max-sm:hidden">Search...</span>
        <kbd className="ml-auto rounded bg-background px-1.5 font-mono text-[11px] leading-5 max-sm:hidden">⌘K</kbd>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search"
        onClick={(event) => event.target === dialog.current && dialog.current?.close()}
        className="mx-auto mt-[12dvh] w-[min(36rem,calc(100vw-2rem))] overflow-hidden rounded-2xl bg-popover text-popover-foreground shadow-2xl ring-1 ring-border backdrop:bg-black/40"
      >
        <div className="flex h-12 items-center gap-2.5 border-b border-border/70 px-4">
          <Search aria-hidden className="size-4 text-muted-foreground" />
          <input
            autoFocus
            role="combobox"
            aria-expanded
            aria-controls={`${id}-list`}
            aria-activedescendant={rows.length ? `${id}-${cursor}` : undefined}
            aria-label="Search the docs"
            placeholder={`Search ${items.length} items`}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setCursor(0)
            }}
            onKeyDown={move}
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
        <div id={`${id}-list`} role="listbox" aria-label="Results" className="h-80 overflow-y-auto p-1.5">
          {rows.map((row, i) => (
            <a
              key={row.href}
              id={`${id}-${i}`}
              href={row.href}
              role="option"
              aria-selected={i === cursor}
              tabIndex={-1}
              onPointerMove={() => setCursor(i)}
              onClick={() => dialog.current?.close()}
              className={cn("flex h-9 items-center justify-between gap-4 rounded-lg px-2.5 text-[13px]", i === cursor && "bg-accent text-accent-foreground")}
            >
              <span className="truncate font-medium">{row.title}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{row.detail}</span>
            </a>
          ))}
          {rows.length === 0 && <p className="py-14 text-center text-sm text-muted-foreground">Nothing found for “{query}”.</p>}
        </div>
      </dialog>
    </>
  )
}

/** Shows which theme the site is wearing, with a way back to the studio and a way out. */
function ThemePill() {
  const theme = useSiteTheme()
  if (!theme) return null
  return (
    <div className="flex h-8 items-center rounded-lg bg-brand-500/12 text-[13px] font-medium text-brand-700 dark:text-brand-300">
      <a href={`#/studio?${theme.query}`} aria-label={`Site theme: ${theme.name}. Open the theme studio`} className="flex h-full items-center gap-1.5 rounded-lg pl-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <span aria-hidden className="size-2.5 rounded-full bg-primary ring-2 ring-brand-500" />
        <span className="max-w-24 truncate max-sm:sr-only">{theme.name}</span>
      </a>
      <button type="button" aria-label="Go back to the normal site colors" title="Go back to the normal site colors" onClick={() => setSiteTheme(undefined)} className="flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-brand-500/12 focus-visible:ring-2 focus-visible:ring-ring">
        <X aria-hidden className="size-3.5" />
      </button>
    </div>
  )
}

export function Header({ menu, className }: { menu?: React.ReactNode; className?: string }) {
  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md">
      <div className={cn("mx-auto flex h-14 items-center gap-2 px-4 text-sm sm:px-6", className)}>
        {menu}
        <Logo />
        <nav aria-label="Main" className="ml-3 max-md:hidden">
          <LinkButton look="quiet" href="#/docs/installation">Docs</LinkButton>
          <LinkButton look="quiet" href="#/components">Components</LinkButton>
          <LinkButton look="quiet" href="#/studio">Themes</LinkButton>
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemePill />
          <SearchDialog />
          <LinkButton look="quiet" href={`https://github.com/${repo}`} className="max-sm:hidden">GitHub</LinkButton>
          <ThemeButton />
        </div>
      </div>
    </header>
  )
}

/** Header, the list of every item on the left, and the page. `current` is the hash of the page shown. */
export function DocsShell({ current, params, children }: { current: string; params: URLSearchParams; children: React.ReactNode }) {
  const drawer = React.useRef<HTMLDialogElement>(null)
  const aside = React.useRef<HTMLDivElement>(null)

  // On the browse page the address holds the section. Other pages keep the last one, unless the item shown is outside it.
  const browsing = current === "#/components"
  const fromAddress = sections.find((s) => s.id === params.get("section"))?.id
  const [kept, setKept] = React.useState(fromAddress)
  if (browsing && kept !== fromAddress) setKept(fromAddress)
  const item = find(current.split("/").at(-1)!)
  const section = !browsing && item && sectionOf(item).id !== kept ? undefined : kept
  const pick = (id?: string) => {
    setKept(id)
    if (browsing) setParams({ section: id, category: undefined })
    aside.current?.scrollTo(0, 0)
  }
  const tabs = <SectionTabs value={section} onValueChange={pick} />

  // Bring the current item into view without moving the page itself.
  React.useEffect(() => {
    const list = aside.current
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]')
    if (!list || !active) return
    const offset = active.getBoundingClientRect().top - list.getBoundingClientRect().top
    if (offset < 0 || offset > list.clientHeight - 60) list.scrollTop += offset - list.clientHeight / 3
  }, [current])

  return (
    <div className="min-h-dvh">
      <Header
        className="max-w-[90rem]"
        menu={
          <SwankButton variant="ghost" size="icon" aria-label="Open the menu" onClick={() => drawer.current?.showModal()} className="-ml-2 lg:hidden">
            <Menu />
          </SwankButton>
        }
      />
      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(event) => (event.target === drawer.current || (event.target as Element).closest("a")) && drawer.current?.close()}
        className="m-0 h-dvh max-h-none w-72 max-w-none bg-background text-foreground shadow-2xl backdrop:bg-black/40 lg:hidden"
      >
        <div className="min-h-full space-y-6 px-6 py-6">{tabs}<Navigation current={current} section={section} /></div>
      </dialog>
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] flex-col pt-6 lg:flex">
          {tabs}
          <div
            ref={aside}
            className="min-h-0 flex-1 overflow-y-auto pt-6 pb-16 pl-2.5 [mask-image:linear-gradient(to_bottom,transparent,black_1.5rem,black_calc(100%-4rem),transparent)] [scrollbar-width:none]"
          >
            <Navigation current={current} section={section} />
          </div>
        </aside>
        <HoverPreview list={aside} />
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  )
}

/** The page column with its contents list on the right. */
export function Article({ sections, wide = false, children }: { sections: { id: string; title: string }[]; wide?: boolean; children: React.ReactNode }) {
  const [active, setActive] = React.useState<string | undefined>(sections[0]?.id)
  const ids = sections.map((section) => section.id).join()
  React.useEffect(() => {
    const update = () => {
      const passed = ids.split(",").filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160)
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      setActive(atEnd ? ids.split(",").at(-1) : (passed.at(-1) ?? ids.split(",")[0]))
    }
    update()
    addEventListener("scroll", update, { passive: true })
    return () => removeEventListener("scroll", update)
  }, [ids])
  return (
    <div className="flex justify-center gap-10 pt-8 pb-24 lg:pt-10">
      <article className={cn("min-w-0 flex-1", wide ? "max-w-5xl" : "max-w-[44rem]")}>{children}</article>
      {!wide && (
        <aside className="hidden w-44 shrink-0 xl:block">
          {sections.length > 0 && (
            <nav aria-label="On this page" className="sticky top-24">
              <h2 className="pb-2 text-xs text-muted-foreground">On this page</h2>
              <ul className="space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      aria-current={section.id === active ? "true" : undefined}
                      onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
                      className={cn("rounded text-left text-[13px] outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring", section.id === active ? "font-medium" : "text-muted-foreground")}
                    >
                      {section.title}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </aside>
      )}
    </div>
  )
}

export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="scroll-mt-24 text-xl font-semibold tracking-[-0.02em]">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-7">{children}</div>
    </section>
  )
}

export function PageTitle({ title, children, action }: { title: string; children?: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h1>
        {action}
      </div>
      {children && <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">{children}</p>}
    </div>
  )
}

/** Underlined tabs. Arrow keys move between them. */
export function Tabs<T extends string>({ label, options, value, onValueChange, children }: { label: string; options: readonly T[]; value: T; onValueChange: (value: T) => void; children?: React.ReactNode }) {
  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0
    if (!step) return
    const next = (options.indexOf(value) + step + options.length) % options.length
    onValueChange(options[next])
    ;(event.currentTarget.children[next] as HTMLElement).focus()
  }
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-border">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex gap-1 self-end">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            role="tab"
            aria-selected={option === value}
            tabIndex={option === value ? 0 : -1}
            onClick={() => onValueChange(option)}
            className={cn(
              "-mb-px h-10 rounded-t-md border-b-2 px-2 text-sm font-medium outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
              option === value ? "border-foreground" : "border-transparent text-muted-foreground"
            )}
          >
            {option}
          </button>
        ))}
      </div>
      {children && <div className="ml-auto flex items-center gap-2 pb-1.5">{children}</div>}
    </div>
  )
}
