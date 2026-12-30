import * as React from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import registry from "@/registry.json"
import { LibraryShell } from "./browse"
import { find, items, type Item } from "./catalog"
import { Install, LinkButton, previewUrl, ThemeButton, useCopy, useTheme, type Theme } from "./ui"

const widths = { Desktop: undefined, Tablet: 820, Phone: 390 }
type Width = keyof typeof widths

const uses: Record<string, string[]> = Object.fromEntries(
  registry.items.map((item) => [item.name, item.registryDependencies.filter((d) => d.includes("/")).map((d) => d.split("/").pop()!)])
)

export function Detail({ item }: { item: Item }) {
  const site = useTheme()
  const [theme, setTheme] = React.useState<Theme>(site.theme)
  const [view, setView] = React.useState<"Preview" | "Code">("Preview")
  const [width, setWidth] = React.useState<Width>("Desktop")
  React.useEffect(() => setTheme(site.theme), [site.theme])

  const siblings = items.filter((other) => other.kind === item.kind)
  const index = siblings.indexOf(item)
  const usedBy = items.filter((other) => uses[other.name]?.includes(item.name))

  return (
    <LibraryShell kind={item.kind} category={item.category} current={item.name}>
      <div className="px-4 pt-4 pb-16 sm:px-6 lg:pt-6">
        <div className="flex items-center justify-between">
          <LinkButton look="quiet" href={`#/components?${new URLSearchParams({ kind: item.kind, category: item.category })}`} className="-ml-3">
            <ArrowLeft aria-hidden className="size-3.5" />
            {item.category}
          </LinkButton>
          <div className="hidden lg:block">
            <ThemeButton />
          </div>
        </div>
        <div className="mt-6 grid items-end gap-5 xl:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{item.title}</h1>
            <p className="mt-2 max-w-xl text-pretty text-muted-foreground">{item.description}</p>
          </div>
          <Install item={item} />
        </div>
        <div className="mt-8 mb-3 flex flex-wrap items-center gap-2">
          <SegmentedControl label="View" options={["Preview", "Code"]} value={view} onValueChange={setView} />
          {view === "Preview" && (
            <>
              <SegmentedControl label="Preview theme" options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} value={theme} onValueChange={setTheme} />
              <SegmentedControl label="Preview width" options={Object.keys(widths) as Width[]} value={width} onValueChange={setWidth} className="max-md:hidden" />
              <LinkButton look="quiet" href={previewUrl(item.name, theme)} target="_blank" rel="noreferrer" className="ml-auto">
                Open <ArrowUpRight aria-hidden className="size-3.5" />
              </LinkButton>
            </>
          )}
        </div>
        {view === "Preview" ? (
          <div className="overflow-hidden rounded-2xl bg-muted/50 ring-1 ring-border/70">
            <iframe
              key={theme}
              title={`${item.title}, ${theme}`}
              src={previewUrl(item.name, theme)}
              className={`mx-auto block w-full bg-background transition-[max-width] duration-300 ease-out motion-reduce:transition-none ${item.kind === "component" ? "h-[30rem]" : "h-[48rem] max-h-[85dvh]"}`}
              style={{ maxWidth: widths[width] ?? "100%" }}
            />
          </div>
        ) : (
          <Code item={item} />
        )}
        {(uses[item.name]?.length > 0 || usedBy.length > 0) && (
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <Related label="Installs with it" names={uses[item.name] ?? []} />
            <Related label="Used in" names={usedBy.map((other) => other.name)} />
          </dl>
        )}
        <nav aria-label="More items" className="mt-12 flex justify-between gap-4 border-t border-border/70 pt-5">
          {siblings[index - 1] ? (
            <LinkButton look="quiet" href={`#/components/${siblings[index - 1].name}`} className="-ml-3"><ArrowLeft aria-hidden className="size-3.5" />{siblings[index - 1].title}</LinkButton>
          ) : <span />}
          {siblings[index + 1] && (
            <LinkButton look="quiet" href={`#/components/${siblings[index + 1].name}`} className="-mr-3">{siblings[index + 1].title}<ArrowRight aria-hidden className="size-3.5" /></LinkButton>
          )}
        </nav>
      </div>
    </LibraryShell>
  )
}

function Related({ label, names }: { label: string; names: string[] }) {
  if (!names.length) return null
  return (
    <div>
      <dt className="text-[13px] font-medium">{label}</dt>
      <dd className="mt-2 flex flex-wrap gap-1.5">
        {names.map((name) => (
          <LinkButton key={name} href={`#/components/${name}`} className="h-7 px-2.5 text-xs">{find(name)?.title ?? name}</LinkButton>
        ))}
      </dd>
    </div>
  )
}

function Code({ item }: { item: Item }) {
  const [code, setCode] = React.useState("")
  const [copied, copy] = useCopy()
  React.useEffect(() => {
    let live = true
    item.source().then((source) => live && setCode(source))
    return () => {
      live = false
    }
  }, [item])
  return (
    <div className="relative">
      <SwankButton size="sm" className="absolute top-3 right-3" onClick={() => copy(code)}>{copied ? "Copied" : "Copy code"}</SwankButton>
      <pre tabIndex={0} className="h-[36rem] overflow-auto rounded-2xl bg-muted/50 p-5 pt-14 font-mono text-xs leading-5 ring-1 ring-border/70 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:pt-5">{code}</pre>
    </div>
  )
}
