import * as React from "react"
import { ArrowRight, ChevronsLeftRight } from "lucide-react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"
import { demos, find, items, type Item } from "./catalog"
import { Header } from "./shell"
import { siteCss } from "./studio/fonts"
import { ThemedFrame } from "./studio/frame"
import { ThemeCard } from "./studio/theme-card"
import { presets, toParams } from "./studio/theme.ts"
import { Boundary, Install, ItemCard, LinkButton, Logo, repo, ScaledFrame, useNear, useTheme } from "./ui"

const pick = (names: string[]) => names.map(find).filter((item): item is Item => Boolean(item))
const stage = pick(["finance-overview", "agent-chat", "audit-log"])
const featured = pick(["bar-chart", "agent-steps", "agent-question", "stat-card", "data-table", "prompt-composer"])
const count = (kind: Item["kind"]) => items.filter((item) => item.kind === kind).length

export function Landing() {
  return (
    <div className="overflow-x-clip">
      <Header className="max-w-6xl" />

      <main>
        <section className="relative mx-auto max-w-[96rem] px-4 pt-16 pb-14 text-center sm:pt-28 sm:pb-20">
          <Floating side="left" names={["prompt-composer", "stat-card"]} />
          <Floating side="right" names={["agent-steps", "agent-question"]} />
          <div className="rise relative mx-auto max-w-2xl">
            <h1 className="text-[2.75rem] leading-[1.02] font-semibold tracking-[-0.045em] text-balance sm:text-7xl">Premium UI without the paywall</h1>
            <p className="mx-auto mt-5 max-w-md text-pretty text-muted-foreground sm:text-lg">
              Pages and components for shadcn/ui, from dashboards to AI chat. Every one is free and yours to change.
            </p>
            <div className="mt-8 flex justify-center gap-2">
              <LinkButton look="primary" href="#/components" className="h-10 rounded-xl px-4 text-sm">Browse {items.length} items <ArrowRight aria-hidden className="size-4" /></LinkButton>
              <LinkButton href={`https://github.com/${repo}`} className="h-10 rounded-xl px-4 text-sm">GitHub</LinkButton>
            </div>
          </div>
        </section>

        <Stage />

        <section aria-labelledby="pieces" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
          <SectionTitle id="pieces" title="Take a page, or just a piece of it">
            {count("page")} full pages and {count("component") + count("block")} smaller parts, built from the same code. Everything here is live.
          </SectionTitle>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item) => <ItemCard key={item.name} item={item} />)}
          </div>
          <div className="mt-8 text-center">
            <LinkButton href="#/components" className="h-10 rounded-xl px-4 text-sm">See the whole library <ArrowRight aria-hidden className="size-4" /></LinkButton>
          </div>
        </section>

        <Starter />

        <Themes />

        <section aria-labelledby="install" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
          <div className="grid items-center gap-10 rounded-3xl bg-muted/60 p-6 sm:p-12 lg:grid-cols-2 lg:gap-16 dark:bg-card">
            <div>
              <h2 id="install" className="text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl">One command, then it's your code</h2>
              <p className="mt-4 max-w-md text-pretty text-muted-foreground">
                The shadcn CLI copies the files into your project. They use your theme colors, and the only package they add is <span className="whitespace-nowrap">lucide-react</span> for icons.
              </p>
            </div>
            <div className="min-w-0">
              {stage[0] && <Install item={stage[0]} className="bg-background dark:bg-muted" />}
              <ul aria-label="Files it adds" className="mt-5 space-y-2 pl-3.5 font-mono text-xs text-muted-foreground">
                {["pages/finance-overview.tsx", "app-shell.tsx", "bar-chart.tsx", "stat-card.tsx"].map((file) => (
                  <li key={file}><span className="text-emerald-600 dark:text-emerald-400">+</span> components/swank/<span className="text-foreground">{file}</span></li>
                ))}
                <li className="pl-[1.2em]">and the other parts it uses</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-4 py-24 text-center sm:py-32">
          <h2 className="mx-auto max-w-xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">No Pro plan. No license key.</h2>
          <p className="mx-auto mt-4 max-w-sm text-pretty text-muted-foreground">FreeSwankUI is MIT licensed, so use it at work, for clients or in your next idea.</p>
          <LinkButton look="primary" href="#/components" className="mt-8 h-10 rounded-xl px-4 text-sm">Browse the library</LinkButton>
        </section>
      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm sm:px-6">
          <Logo />
          <div className="-mr-3 flex">
            <LinkButton look="quiet" href="#/components">Components</LinkButton>
            <LinkButton look="quiet" href={`https://github.com/${repo}`}>GitHub</LinkButton>
            <LinkButton look="quiet" href={`https://github.com/${repo}/blob/master/LICENSE`}>MIT license</LinkButton>
          </div>
        </div>
      </footer>
    </div>
  )
}

function SectionTitle({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="grid items-end gap-4 md:grid-cols-2">
      <h2 id={id} className="max-w-md text-3xl font-semibold tracking-[-0.035em] text-balance sm:text-4xl">{title}</h2>
      <p className="max-w-sm text-pretty text-muted-foreground md:justify-self-end">{children}</p>
    </div>
  )
}

/** Real components, tilted and faded at the edges of the hero. */
function Floating({ side, names }: { side: "left" | "right"; names: string[] }) {
  const left = side === "left"
  return (
    <div
      aria-hidden
      inert
      className={cn(
        "pointer-events-none absolute top-16 hidden w-[25rem] perspective-distant select-none xl:block",
        left ? "-left-16 [mask-image:linear-gradient(to_right,transparent,black_35%,black_60%,transparent)]" : "-right-16 [mask-image:linear-gradient(to_left,transparent,black_35%,black_60%,transparent)]"
      )}
    >
      <div className={cn("space-y-6 py-6", left ? "rotate-x-6 rotate-y-24 -rotate-z-3" : "rotate-x-6 -rotate-y-24 rotate-z-3")}>
        {names.map((name, i) => {
          const Demo = demos[name]
          return Demo ? (
            <div key={name} className="drift flex w-full justify-center text-left" style={{ animationDelay: `${i * -4 - (left ? 0 : 2)}s` }}>
              <Boundary><React.Suspense><Demo /></React.Suspense></Boundary>
            </div>
          ) : null
        })}
      </div>
    </div>
  )
}

const app = (path: string, theme: string) => `./?frame=${theme}-app${path}#/live/saas-starter${path}?demo=1&bare=1&theme=${theme}`

/** The starter app, running: its dashboard on a wide screen and a project on a phone. */
function Starter() {
  const { theme } = useTheme()
  const [ref, near] = useNear<HTMLDivElement>()
  const [loaded, setLoaded] = React.useState(false)
  React.useEffect(() => {
    if (near) setLoaded(true)
  }, [near])
  return (
    <section aria-labelledby="starter" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionTitle id="starter" title="Or start with the whole app">
        A SaaS front end with sign-in, projects, a team and billing already wired together. It runs on sample data until you connect your own.
      </SectionTitle>
      <div ref={ref} className="relative mt-10 pb-10 sm:pb-14">
        <div className="relative mr-6 aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-xl ring-1 shadow-black/5 ring-border sm:mr-20 sm:aspect-[16/10] dark:shadow-black/40">
          {loaded && <ScaledFrame name="app-wide" title="The starter app's dashboard" theme={theme} width={1280} src={app("/dashboard", theme)} />}
        </div>
        <div className="absolute right-0 bottom-0 aspect-[9/19] w-[30%] max-w-60 overflow-hidden rounded-[1.25rem] bg-muted shadow-2xl ring-4 shadow-black/20 ring-background outline-1 outline-border sm:w-[22%] sm:rounded-[1.75rem] sm:ring-8 dark:shadow-black/60">
          {loaded && <ScaledFrame name="app-phone" title="A project in the starter app on a phone" theme={theme} width={390} src={app("/projects/puddle-shop", theme)} />}
        </div>
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <LinkButton look="primary" href="#/live/saas-starter?demo=1" className="h-10 rounded-xl px-4 text-sm">Click through the app <ArrowRight aria-hidden className="size-4" /></LinkButton>
        <LinkButton href="#/starters/saas-starter" className="h-10 rounded-xl px-4 text-sm">How to install it</LinkButton>
      </div>
    </section>
  )
}

const shown = ["clay", "moss", "plum", "signal", "rosewood", "tide"].map((id) => presets.find((preset) => preset.id === id)!)

/** A real page that changes with the theme you pick. */
function Themes() {
  const { theme: mode } = useTheme()
  const [preset, setPreset] = React.useState(shown[0])
  const [ref, near] = useNear<HTMLDivElement>()
  const [loaded, setLoaded] = React.useState(false)
  React.useEffect(() => {
    if (near) setLoaded(true)
  }, [near])
  const css = React.useMemo(() => siteCss(preset.theme), [preset])
  return (
    <section aria-labelledby="themes" className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 sm:pt-32">
      <SectionTitle id="themes" title="Your colors, on all of it">
        Pick colors, corners and fonts, and every page follows. Then one command puts your theme in your project.
      </SectionTitle>
      <div ref={ref} className="mt-10 grid gap-3 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-6">
        <div className="flex flex-col gap-4">
          <div role="group" aria-label="Theme" className="grid grid-cols-3 gap-2.5 lg:grid-cols-2">
            {shown.map((entry) => <ThemeCard key={entry.id} preset={entry} active={entry === preset} onClick={() => setPreset(entry)} />)}
          </div>
          <LinkButton look="primary" href={`#/studio?${new URLSearchParams(toParams(preset.theme))}`} className="h-10 rounded-xl px-4 text-sm max-lg:order-last lg:mt-auto">Make your own <ArrowRight aria-hidden className="size-4" /></LinkButton>
        </div>
        <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-xl shadow-black/5 ring-1 ring-border sm:aspect-[16/10] dark:shadow-black/40">
          {loaded && <ThemedFrame name="studio-kit" title={`Components in the ${preset.name} theme`} css={css} mode={mode} width={matchMedia("(max-width: 40rem)").matches ? 390 : 1280} still className="size-full" />}
        </div>
      </div>
    </section>
  )
}

/** One page shown twice, light on the left of the handle and dark on the right. */
function Stage() {
  const [name, setName] = React.useState(stage[0]?.name ?? "")
  const [split, setSplit] = React.useState(50)
  const [width, setWidth] = React.useState(1440)
  React.useEffect(() => {
    const query = matchMedia("(max-width: 40rem)")
    const update = () => setWidth(query.matches ? 760 : 1440)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])
  if (!name) return null
  const title = find(name)!.title
  return (
    <section aria-label="Pages in light and dark" className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="mb-5 flex justify-center">
        <SegmentedControl label="Page" value={name} onValueChange={setName} options={stage.map((item) => ({ value: item.name, label: item.title }))} />
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-2xl shadow-black/10 ring-1 ring-border sm:aspect-[16/10] dark:shadow-black/60">
        <ScaledFrame key={`light-${name}`} name={name} title={`${title}, light`} theme="light" width={width} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
          <ScaledFrame key={`dark-${name}`} name={name} title={`${title}, dark`} theme="dark" width={width} />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={split}
          aria-label="Move the split between light and dark"
          onChange={(event) => setSplit(Number(event.target.value))}
          className="peer absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
        />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-brand-500 peer-focus-visible:w-0.5" style={{ left: `${split}%` }} />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-brand-600 text-white shadow-lg peer-focus-visible:ring-4 peer-focus-visible:ring-brand-500/40"
          style={{ left: `${split}%` }}
        >
          <ChevronsLeftRight className="size-4" />
        </div>
      </div>
      <p className="mt-4 text-center text-[13px] text-muted-foreground">Drag to compare light and dark.</p>
    </section>
  )
}
