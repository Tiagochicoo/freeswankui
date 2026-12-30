import * as React from "react"
import { createRoot } from "react-dom/client"
import { ArrowUpRight, Check, Copy, Moon, Sun } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import meta from "@/registry.meta.json"
import { demos, pages } from "./catalog"
import "./index.css"

const repo = "Tiagochicoo/freeswankui"
const info = meta as Record<string, { title: string; description: string }>
const sources = import.meta.glob<string>("../components/swank/**/*.tsx", { query: "?raw", import: "default" })
const isDark = () => document.documentElement.classList.contains("dark")

function useCopy() {
  const [copied, setCopied] = React.useState(false)
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return [copied, copy] as const
}

function Install({ name }: { name: string }) {
  const command = `npx shadcn@latest add ${repo}/${name}`
  const [copied, copy] = useCopy()
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-lg bg-muted py-1 pr-1 pl-3">
      <code className="min-w-0 flex-1 overflow-x-auto py-1 font-mono text-xs whitespace-nowrap">{command}</code>
      <SwankButton variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : `Copy install command for ${info[name].title}`} onClick={() => copy(command)}>
        {copied ? <Check /> : <Copy />}
      </SwankButton>
    </div>
  )
}

function Code({ name, page }: { name: string; page: boolean }) {
  const [code, setCode] = React.useState<string>()
  const [copied, copy] = useCopy()
  return (
    <details
      className="mt-3 text-[13px]"
      onToggle={async (event) => {
        if (event.currentTarget.open && !code) setCode(await sources[`../components/swank/${page ? "pages/" : ""}${name}.tsx`]())
      }}
    >
      <summary className="w-fit cursor-pointer rounded text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">View code</summary>
      {code && (
        <div className="relative mt-2">
          <SwankButton size="sm" className="absolute top-2 right-2" onClick={() => copy(code)}>{copied ? "Copied" : "Copy"}</SwankButton>
          <pre tabIndex={0} className="max-h-96 overflow-auto rounded-xl bg-muted p-4 font-mono text-xs leading-5">{code}</pre>
        </div>
      )}
    </details>
  )
}

const pageWidth = 1440
const pageHeight = 900

/** The real page in an iframe, laid out at desktop width and scaled to fit. */
function PagePreview({ name, theme }: { name: string; theme: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const [scale, setScale] = React.useState(0.5)
  React.useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / pageWidth))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} className="relative aspect-[16/10] overflow-hidden rounded-xl ring-1 ring-border">
      <iframe
        key={theme}
        loading="lazy"
        title={`${info[name].title} preview`}
        src={`./?frame=${theme}#/preview/${name}?theme=${theme}`}
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: pageWidth, height: pageHeight, transform: `scale(${scale})` }}
      />
    </div>
  )
}

function PageCard({ name, siteTheme }: { name: string; siteTheme: string }) {
  const [theme, setTheme] = React.useState(siteTheme)
  React.useEffect(() => setTheme(siteTheme), [siteTheme])
  return (
    <article id={name}>
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-semibold tracking-[-0.01em]">{info[name].title}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{info[name].description}</p>
        </div>
        <div className="flex items-center gap-2">
          <SegmentedControl label={`${info[name].title} theme`} value={theme} onValueChange={setTheme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
          <a href={`#/preview/${name}`} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium shadow-xs ring-1 ring-border outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring">
            Open <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        </div>
      </div>
      <PagePreview name={name} theme={theme} />
      <div className="mt-3"><Install name={name} /></div>
      <Code name={name} page />
    </article>
  )
}

function Site() {
  const [dark, setDark] = React.useState(isDark)
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark)
    try {
      localStorage.setItem("theme", dark ? "light" : "dark")
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
    setDark(!dark)
  }
  const theme = dark ? "dark" : "light"
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <header className="flex h-16 items-center justify-between">
        <span className="font-semibold tracking-[-0.02em]">FreeSwankUI</span>
        <div className="flex items-center gap-1">
          <a href={`https://github.com/${repo}`} className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">GitHub</a>
          <SwankButton variant="ghost" size="icon" aria-label="Toggle light and dark theme" onClick={toggle}>{dark ? <Sun /> : <Moon />}</SwankButton>
        </div>
      </header>
      <main>
        <section className="py-14 sm:py-20">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl">Swanky pages for shadcn/ui. All of them free.</h1>
          <p className="mt-4 max-w-xl text-pretty text-muted-foreground">Dashboards, tables and AI chat you can add with one command. MIT licensed, light and dark, no paid tier.</p>
          <div className="mt-7 max-w-lg"><Install name="finance-overview" /></div>
        </section>
        <section aria-labelledby="pages">
          <h2 id="pages" className="mb-8 text-2xl font-semibold tracking-[-0.02em]">Pages</h2>
          <div className="space-y-16">{Object.keys(pages).map((name) => <PageCard key={name} name={name} siteTheme={theme} />)}</div>
        </section>
        <section aria-labelledby="components" className="pt-20">
          <h2 id="components" className="text-2xl font-semibold tracking-[-0.02em]">Components</h2>
          <p className="mt-1 mb-8 text-sm text-muted-foreground">Everything the pages are built from, each one usable alone.</p>
          <div className="grid gap-x-6 gap-y-12 md:grid-cols-2">
            {Object.entries(demos).map(([name, Demo]) => (
              <article key={name} id={name} className={name === "app-shell" || name === "data-table" ? "min-w-0 md:col-span-2" : "min-w-0"}>
                <h3 className="text-sm font-semibold">{info[name].title}</h3>
                <p className="mt-0.5 text-[13px] text-muted-foreground">{info[name].description}</p>
                <div className="my-3 flex min-h-72 items-center justify-center rounded-xl bg-background p-6 ring-1 ring-border/70"><React.Suspense><Demo /></React.Suspense></div>
                <Install name={name} />
                <Code name={name} page={false} />
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="mt-20 border-t py-8 text-[13px] text-muted-foreground">MIT licensed. Use it in anything, including paid work.</footer>
    </div>
  )
}

function App() {
  const [hash, setHash] = React.useState(location.hash)
  React.useEffect(() => {
    const update = () => setHash(location.hash)
    addEventListener("hashchange", update)
    return () => removeEventListener("hashchange", update)
  }, [])
  const Page = pages[hash.match(/^#\/preview\/([\w-]+)/)?.[1] ?? ""]
  return Page ? <React.Suspense><Page /></React.Suspense> : <Site />
}

createRoot(document.getElementById("root")!).render(<App />)
