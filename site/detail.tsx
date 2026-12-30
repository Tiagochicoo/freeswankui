import * as React from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"
import { demoSource, examples, items, loadDoc, packagesOf, partsOf, usedBy, withParts, type Item } from "./catalog"
import { CodeBlock, CopyButton } from "./code"
import type { Doc } from "./doc-types"
import { Article, PageTitle, Section, Tabs } from "./shell"
import { Boundary, installCommand, LinkButton, managers, previewUrl, useSize, useTheme, type Manager, type Theme } from "./ui"

export function Detail({ item }: { item: Item }) {
  const [doc, setDoc] = React.useState<Doc>({})
  React.useEffect(() => {
    let live = true
    loadDoc(item.name).then((loaded) => live && setDoc(loaded))
    return () => {
      live = false
    }
  }, [item])

  const order = [...items.filter((i) => i.kind === "page"), ...items.filter((i) => i.kind === "block"), ...items.filter((i) => i.kind === "component")]
  const index = order.indexOf(item)
  const [previous, next] = [order[index - 1], order[index + 1]]
  const shown = (doc.examples ?? []).filter((example) => examples[`${item.name}/${example.file}`])
  const related = [...new Set([...partsOf(item.name), ...usedBy(item.name)])]

  const sections = [
    { id: "installation", title: "Installation", show: true },
    { id: "when", title: "When to use it", show: Boolean(doc.when) },
    { id: "usage", title: "Usage", show: Boolean(doc.usage) },
    { id: "examples", title: "Examples", show: shown.length > 0 },
    { id: "keyboard", title: "Keyboard", show: Boolean(doc.keyboard?.length) },
    { id: "api", title: "API reference", show: Boolean(doc.api?.length) },
    { id: "related", title: "Related", show: related.length > 0 },
  ].filter((section) => section.show)

  return (
    <Article sections={sections} wide={item.kind !== "component"}>
      <PageTitle
        title={item.title}
        action={
          <div className="flex gap-1.5 pt-1">
            {previous && <LinkButton href={`#/components/${previous.name}`} aria-label={`Previous: ${previous.title}`} title={previous.title} className="w-8 px-0"><ArrowLeft aria-hidden className="size-4" /></LinkButton>}
            {next && <LinkButton href={`#/components/${next.name}`} aria-label={`Next: ${next.title}`} title={next.title} className="w-8 px-0"><ArrowRight aria-hidden className="size-4" /></LinkButton>}
          </div>
        }
      >
        {item.description}
      </PageTitle>

      <Preview key={item.name} item={item} />

      <Section id="installation" title="Installation"><Installation item={item} /></Section>
      {doc.when && <Section id="when" title="When to use it"><p className="max-w-prose text-pretty text-muted-foreground">{doc.when}</p></Section>}
      {doc.usage && <Section id="usage" title="Usage"><CodeBlock code={doc.usage} /></Section>}
      {shown.length > 0 && (
        <Section id="examples" title="Examples">
          {shown.map((example) => {
            const { Example, source } = examples[`${item.name}/${example.file}`]
            return (
              <div key={example.file} className="pb-6 last:pb-0">
                <h3 className="font-medium">{example.title}</h3>
                {example.description && <p className="text-muted-foreground">{example.description}</p>}
                <div className="mt-3 rounded-xl ring-1 ring-border">
                  <div className="flex min-h-48 items-center justify-center p-6 text-sm leading-normal sm:p-10">
                    <Boundary><React.Suspense><Example /></React.Suspense></Boundary>
                  </div>
                  <CodeBlock load={source} fold className="rounded-t-none border-t border-border" />
                </div>
              </div>
            )
          })}
        </Section>
      )}
      {doc.keyboard && doc.keyboard.length > 0 && (
        <Section id="keyboard" title="Keyboard">
          <Table head={["Key", "What it does"]} rows={doc.keyboard.map((row) => [<kbd className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs">{row.keys}</kbd>, row.action])} />
        </Section>
      )}
      {doc.api && doc.api.length > 0 && (
        <Section id="api" title="API reference">
          {doc.api.map((table) => (
            <div key={table.component} className="pb-4 last:pb-0">
              <h3 className="mb-2 font-mono text-sm font-medium">{table.component}</h3>
              <Table
                head={["Prop", "Type", "Default"]}
                rows={table.props.map((prop) => [
                  <div className="min-w-40"><code className="font-mono text-xs font-medium">{prop.name}</code><p className="mt-0.5 text-muted-foreground">{prop.description}</p></div>,
                  <code className="font-mono text-xs text-muted-foreground">{prop.type}</code>,
                  prop.default ? <code className="font-mono text-xs text-muted-foreground">{prop.default}</code> : <span className="text-muted-foreground">-</span>,
                ])}
              />
            </div>
          ))}
        </Section>
      )}
      {related.length > 0 && (
        <Section id="related" title="Related">
          <div className="flex flex-wrap gap-1.5">
            {related.map((other) => <LinkButton key={other.name} href={`#/components/${other.name}`}>{other.title}</LinkButton>)}
          </div>
        </Section>
      )}
      <nav aria-label="Previous and next" className="mt-16 flex justify-between gap-4">
        {previous ? <LinkButton href={`#/components/${previous.name}`}><ArrowLeft aria-hidden className="size-3.5" />{previous.title}</LinkButton> : <span />}
        {next && <LinkButton href={`#/components/${next.name}`}>{next.title}<ArrowRight aria-hidden className="size-3.5" /></LinkButton>}
      </nav>
    </Article>
  )
}

const screens = { Desktop: 1440, Tablet: 820, Phone: 390 }
type ScreenName = keyof typeof screens

function Preview({ item }: { item: Item }) {
  const site = useTheme()
  const [theme, setTheme] = React.useState<Theme>(site.theme)
  const [screen, setScreen] = React.useState<ScreenName>(() => (matchMedia("(max-width: 40rem)").matches ? "Phone" : "Desktop"))
  const [view, setView] = React.useState<"Preview" | "Code">("Preview")
  const [box, size] = useSize<HTMLDivElement>()
  React.useEffect(() => setTheme(site.theme), [site.theme])

  // Pages are laid out at the chosen screen width and scaled down to fit. Components use the space they have.
  const page = item.kind === "page"
  const width = page ? screens[screen] : size.width
  const scale = page ? Math.min(1, size.width / width) : 1

  // A component taller than the box makes the box grow, up to a limit, so its lower half isn't hidden.
  const [tall, setTall] = React.useState(0)
  const watch = React.useRef<ResizeObserver>(undefined)
  React.useEffect(() => () => watch.current?.disconnect(), [])
  const measure = (frame: HTMLIFrameElement) => {
    const body = frame.contentDocument?.body
    if (page || !body) return
    watch.current?.disconnect()
    watch.current = new ResizeObserver(() => setTall((old) => (body.offsetHeight > frame.clientHeight ? Math.min(760, Math.max(old, body.offsetHeight)) : old)))
    watch.current.observe(body)
  }
  return (
    <div>
      <Tabs label="View" options={["Preview", "Code"]} value={view} onValueChange={setView}>
        {view === "Preview" && (
          <>
            {page && <SegmentedControl label="Screen" options={Object.keys(screens) as ScreenName[]} value={screen} onValueChange={setScreen} className="max-md:hidden" />}
            <SegmentedControl label="Preview theme" options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} value={theme} onValueChange={setTheme} />
            <LinkButton look="quiet" href={previewUrl(item.name, theme)} target="_blank" rel="noreferrer" aria-label="Open the preview in a new tab" title="Open in a new tab" className="w-8 px-0">
              <ArrowUpRight aria-hidden className="size-4" />
            </LinkButton>
          </>
        )}
      </Tabs>
      {view === "Code" && <CodeBlock load={page ? item.source : (demoSource(item.name) ?? item.source)} />}
      <div hidden={view === "Code"} className="overflow-hidden rounded-xl ring-1 ring-border">
        <div ref={box} className={cn("relative overflow-hidden bg-muted/40", page ? "aspect-[3/4] sm:aspect-[16/10]" : item.kind === "block" ? "h-[36rem]" : "h-[26rem]")} style={{ minHeight: tall || undefined }}>
          {size.width > 0 && (
            <iframe
              key={theme}
              title={`${item.title}, ${theme}`}
              src={previewUrl(item.name, theme)}
              onLoad={(event) => measure(event.currentTarget)}
              className="absolute top-0 origin-top-left bg-background"
              style={{ width, height: size.height / scale, left: (size.width - width * scale) / 2, transform: scale < 1 ? `scale(${scale})` : undefined }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

function Installation({ item }: { item: Item }) {
  const [way, setWay] = React.useState<"Command" | "Manual">("Command")
  const [manager, setManager] = React.useState<Manager>(() => {
    try {
      return managers.find((name) => name === localStorage.getItem("manager")) ?? "npm"
    } catch {
      return "npm"
    }
  })
  const choose = (name: Manager) => {
    setManager(name)
    try {
      localStorage.setItem("manager", name)
    } catch {
      // Storage can be blocked. The choice still holds for this page.
    }
  }
  const command = installCommand(item.name, manager)
  const parts = withParts(item.name)
  const packages = packagesOf(item.name)
  return (
    <>
      <Tabs label="How to install" options={["Command", "Manual"]} value={way} onValueChange={setWay} />
      {way === "Command" ? (
        <div className="overflow-hidden rounded-xl bg-muted/60 dark:bg-card">
          <div className="flex items-center justify-between border-b border-border/70 px-2 py-1.5">
            <SegmentedControl label="Package manager" options={managers} value={manager} onValueChange={choose} className="bg-transparent" />
            <CopyButton text={command} label="Copy install command" />
          </div>
          <pre tabIndex={0} className="overflow-x-auto px-4 py-3.5 font-mono text-[13px] leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"><code>{command}</code></pre>
        </div>
      ) : (
        <ol className="space-y-6">
          {packages.length > 0 && (
            <li>
              <p className="mb-2">1. Install {packages.length === 1 ? "the package" : "the packages"} it uses.</p>
              <CodeBlock plain code={`npm install ${packages.join(" ")}`} />
            </li>
          )}
          <li>
            <p className="mb-2">{packages.length > 0 ? 2 : 1}. Copy {parts.length === 1 ? "this file" : `these ${parts.length} files`} into your project.</p>
            <div className="divide-y divide-border/70 rounded-xl ring-1 ring-border">
              {parts.map((part) => <FileRow key={part.name} item={part} />)}
            </div>
          </li>
        </ol>
      )}
      <p className="text-[13px] text-muted-foreground">
        New to shadcn/ui? Start with the <a href="#/docs/installation" className="font-medium text-foreground underline underline-offset-4">installation guide</a>.
      </p>
    </>
  )
}

function FileRow({ item }: { item: Item }) {
  const [open, setOpen] = React.useState(false)
  return (
    <details onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="cursor-pointer rounded-xl px-4 py-2 font-mono text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring">{item.path}</summary>
      {open && <CodeBlock load={item.source} className="rounded-t-none" />}
    </details>
  )
}

function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl ring-1 ring-border">
      <table className="w-full text-left text-[13px] leading-5">
        <thead>
          <tr className="border-b border-border bg-muted/50">{head.map((title) => <th key={title} scope="col" className="px-4 py-2 font-medium">{title}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border/70 last:border-0">{row.map((cell, j) => <td key={j} className="px-4 py-2.5 align-top">{cell}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
