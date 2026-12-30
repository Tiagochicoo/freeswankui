import * as React from "react"
import { ArrowDownToLine, Check, Globe, Link2, Shuffle, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Slider } from "@/components/swank/slider"
import { cn } from "@/lib/utils"
import { items } from "../catalog"
import { setParams } from "../router"
import { Header } from "../shell"
import { setSiteTheme, useSiteTheme } from "../site-theme"
import { useCopy, useSize, useTheme, type Theme as Mode } from "../ui"
import { parseHex } from "./color.ts"
import { ExportDialog } from "./export"
import { siteCss } from "./fonts"
import { ThemedFrame } from "./frame"
import { ThemeCard } from "./theme-card"
import { build, fonts, fromParams, grays, pages, presetOf, presets, sameTheme, toParams, type FontId, type GrayId, type PageId, type Theme } from "./theme.ts"

const scenes = [
  { value: "studio-kit", label: "Mix" },
  { value: "finance-overview", label: "Dashboard" },
  { value: "agent-chat", label: "Chat" },
  { value: "task-table", label: "Table" },
  { value: "sales-pipeline", label: "Board" },
]
const others = items.filter((item) => item.kind === "page" && !scenes.some((scene) => scene.value === item.name))
const swatches = ["#dc2f45", "#e2571e", "#b7791f", "#3f8f3a", "#0f8a7e", "#1f7ae0", "#5146e5", "#9a3fd5", "#cf3f8d"]

const pick = <T,>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)]
/** A random theme that still looks designed: related colors, and font pairs that go together. */
function surprise(): Theme {
  const main = Math.random() < 0.3 ? "ink" : pick(swatches)
  const [text, title] = pick<[FontId, Theme["title"]]>([
    ["geist", "same"], ["inter", "same"], ["figtree", "same"], ["manrope", "same"], ["outfit", "same"], ["plus-jakarta-sans", "same"], ["nunito", "same"],
    ["dm-sans", "playfair-display"], ["instrument-sans", "newsreader"], ["hanken-grotesk", "fraunces"], ["figtree", "lora"], ["inter", "bricolage-grotesque"], ["dm-sans", "space-grotesk"],
  ])
  return {
    main,
    accent: main === "ink" || Math.random() < 0.25 ? pick(swatches) : "main",
    gray: main === "ink" ? pick<GrayId>(["neutral", "stone", "slate", "match"]) : pick<GrayId>(["match", "match", "neutral", "stone"]),
    page: pick<PageId>(["plain", "soft", "soft", "rich"]),
    radius: pick([0, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1]),
    font: text,
    title,
  }
}

const describe = (theme: Theme) => presetOf(theme)?.name ?? "Your theme"

export function Studio({ params }: { params: URLSearchParams }) {
  const site = useTheme()
  const siteTheme = useSiteTheme()
  // The address holds the theme. Without one, start from the theme the site is wearing.
  const query = params.has("main") ? params.toString() : (siteTheme?.query ?? "")
  const theme = React.useMemo(() => fromParams(new URLSearchParams(query)), [query])
  const built = React.useMemo(() => build(theme), [theme])
  const css = React.useMemo(() => siteCss(theme), [theme])

  const [past, setPast] = React.useState<Theme[]>([])
  const lastEdit = React.useRef({ what: "", at: 0 })
  const change = (next: Partial<Theme>) => {
    // Dragging through a color picker is one step back, not a hundred.
    const what = Object.keys(next).join()
    const now = Date.now()
    if (what !== lastEdit.current.what || now - lastEdit.current.at > 800) setPast((list) => [...list.slice(-49), theme])
    lastEdit.current = { what, at: now }
    setParams(toParams({ ...theme, ...next }))
  }
  const undo = () => {
    lastEdit.current = { what: "", at: 0 }
    setParams(toParams(past[past.length - 1]))
    setPast(past.slice(0, -1))
  }

  const [mode, setMode] = React.useState<Mode | "both">(site.theme)
  const [scene, setScene] = React.useState(scenes[0].value)
  const [linked, copyLink] = useCopy()
  const dialog = React.useRef<HTMLDialogElement>(null)
  const name = describe(theme)
  const worn = siteTheme !== undefined && sameTheme(fromParams(new URLSearchParams(siteTheme.query)), theme)
  const wear = () => setSiteTheme(worn ? undefined : { name, query: new URLSearchParams(toParams(theme)).toString(), css })
  const share = () => copyLink(`${location.origin}${location.pathname}#/studio?${new URLSearchParams(toParams(theme))}`)

  const readMode: Mode = mode === "both" ? site.theme : mode
  return (
    <div className="min-h-dvh lg:flex lg:h-dvh lg:flex-col">
      <Header className="max-w-none" />
      <main className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[22rem_minmax(0,1fr)]">
        <h1 className="sr-only">Theme studio</h1>

        <section aria-label="Preview" className="sticky top-14 z-20 border-y border-border/70 bg-background lg:static lg:order-2 lg:flex lg:min-h-0 lg:flex-col lg:border-b-0 lg:border-l">
          <div className="flex h-12 items-center gap-2 overflow-x-auto px-3 [scrollbar-width:none] lg:px-4">
            <SegmentedControl label="What to preview" options={scenes} value={scene} onValueChange={setScene} className="shrink-0 max-sm:hidden" />
            <select
              aria-label="Preview another page"
              value={scene}
              onChange={(event) => setScene(event.target.value)}
              className="h-8 min-w-0 flex-1 cursor-pointer rounded-lg bg-muted px-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring sm:hidden"
            >
              <optgroup label="Start here">{scenes.map((entry) => <option key={entry.value} value={entry.value}>{entry.label}</option>)}</optgroup>
              <optgroup label="More pages">{others.map((page) => <option key={page.name} value={page.name}>{page.title}</option>)}</optgroup>
            </select>
            <select
              aria-label="Preview another page"
              value={others.some((page) => page.name === scene) ? scene : ""}
              onChange={(event) => setScene(event.target.value)}
              className={cn("h-8 w-32 cursor-pointer rounded-lg bg-muted px-2 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:hidden", !others.some((page) => page.name === scene) && "text-muted-foreground")}
            >
              <option value="" disabled>More pages</option>
              {others.map((page) => <option key={page.name} value={page.name}>{page.title}</option>)}
            </select>
            <SegmentedControl
              label="Preview in"
              options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }, { value: "both", label: "Both" }]}
              value={mode}
              onValueChange={setMode}
              className="ml-auto shrink-0"
            />
          </div>
          <Stage scene={scene} css={css} mode={mode} />
        </section>

        <div className="lg:order-1 lg:flex lg:min-h-0 lg:flex-col">
          <div className="space-y-8 px-4 py-6 max-lg:[&_:is(button,input,select)]:scroll-mt-[calc(36dvh+7.5rem)] max-lg:[&_:is(button,input,select)]:scroll-mb-32 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:px-5">
            <Group title="Starting themes" action={
              <div className="flex gap-1">
                <SwankButton variant="ghost" size="icon-sm" aria-label="Undo" title="Undo" disabled={past.length === 0} onClick={undo}><Undo2 /></SwankButton>
                <SwankButton variant="ghost" size="sm" onClick={() => change(surprise())}><Shuffle /> Surprise me</SwankButton>
              </div>
            }>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {presets.map((preset) => (
                  <ThemeCard key={preset.id} preset={preset} active={sameTheme(preset.theme, theme)} onClick={() => change(preset.theme)} />
                ))}
              </div>
            </Group>

            <Group title="Buttons">
              <ColorRow label="Button color" value={theme.main} onValueChange={(main) => change({ main })} extra={{ value: "ink", label: "Black, or white in the dark", className: "bg-linear-135 from-neutral-900 from-50% to-neutral-100 to-50%" }} />
              <Moved light={built.moved.light} dark={built.moved.dark} />
            </Group>

            <Group title="Highlights" note="Links, charts, switches and selections.">
              <ColorRow label="Highlight color" value={theme.accent} onValueChange={(accent) => change({ accent })} extra={{ value: "main", label: "Same as buttons", style: { background: built.swatch[readMode].main } }} />
              <div aria-hidden className="mt-3 flex h-5 overflow-hidden rounded-md">
                {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((step) => <span key={step} className="flex-1" style={{ background: built.light[`brand-${step}`] }} />)}
              </div>
            </Group>

            <Group title="Grays and page">
              <div role="radiogroup" aria-label="Gray" className="flex flex-wrap gap-2">
                {(Object.keys(grays) as GrayId[]).map((id) => (
                  <Dot key={id} group="gray" label={grays[id].label} checked={theme.gray === id} onChange={() => change({ gray: id })} style={{ background: `linear-gradient(135deg, ${build({ ...theme, gray: id, page: "rich" }).light.border} 50%, ${build({ ...theme, gray: id, page: "rich" }).dark.muted} 50%)` }} />
                ))}
              </div>
              <SegmentedControl label="Page tint" options={(Object.keys(pages) as PageId[]).map((id) => ({ value: id, label: pages[id].label }))} value={theme.page} onValueChange={(page) => change({ page })} className="mt-3 flex [&>label]:flex-1" />
            </Group>

            <Group title="Corners">
              <Slider label="Size" min={0} max={1.25} step={0.125} value={theme.radius} onValueChange={(radius) => change({ radius })} format={(value) => (value === 0 ? "Square" : `${value * 16}px`)} />
            </Group>

            <Group title="Fonts">
              <FontPick label="Text" value={theme.font} onChange={(font) => change({ font: font as FontId })} />
              <FontPick label="Titles" value={theme.title} same onChange={(title) => change({ title: title as Theme["title"] })} />
            </Group>

            <Group title="Readability" note="The studio picks text colors for you, so every pair passes the WCAG AA standard of 4.5.">
              <ul className="space-y-1.5">
                {built.checks[readMode].map((check) => (
                  <li key={check.label} className="flex items-center gap-3 text-[13px]">
                    <span aria-hidden className="flex h-7 w-11 items-center justify-center rounded-md text-xs font-semibold ring-1 ring-border/70 ring-inset" style={{ color: check.text, background: check.back }}>Aa</span>
                    <span className="flex-1">{check.label}</span>
                    <span className="text-muted-foreground tabular-nums">{check.ratio.toFixed(1)}</span>
                    <span className={cn("flex items-center gap-1 text-xs font-medium", check.ratio >= 4.5 ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400")}>{check.ratio >= 4.5 ? <><Check aria-hidden className="size-3" /> Pass</> : "Low"}</span>
                  </li>
                ))}
              </ul>
            </Group>
          </div>

          <div className="sticky bottom-0 z-20 grid grid-cols-[1fr_auto_auto] gap-2 border-t border-border/70 bg-background/90 p-3 backdrop-blur-md lg:static lg:grid-cols-2 lg:px-5">
            <SwankButton variant="primary" size="lg" className="lg:col-span-2" onClick={() => dialog.current?.showModal()}><ArrowDownToLine /> Get this theme</SwankButton>
            <SwankButton title="Copy a link to this theme" className="max-lg:h-10 max-lg:px-3.5" onClick={share}>{linked ? <Check /> : <Link2 />} <span className="max-lg:sr-only">{linked ? "Copied" : "Copy link"}</span></SwankButton>
            <SwankButton aria-pressed={worn} title={worn ? "Go back to the normal site colors" : "See every component on this site in your theme"} className={cn("max-lg:h-10 max-lg:px-3.5", worn && "text-brand-700 dark:text-brand-300")} onClick={wear}>{worn ? <Check /> : <Globe />} <span className="max-lg:sr-only">{worn ? "On this site" : "Try on this site"}</span></SwankButton>
          </div>
        </div>
      </main>
      <p role="status" className="sr-only">{linked ? "Link copied" : ""}</p>
      <ExportDialog ref={dialog} theme={theme} name={name === "Your theme" ? "your theme" : name} />
    </div>
  )
}

function Stage({ scene, css, mode }: { scene: string; css: string; mode: Mode | "both" }) {
  const [box, size] = useSize<HTMLDivElement>()
  const both = mode === "both"
  // Side by side needs room. On a narrow screen the two share the height.
  const beside = size.width > 700
  const room = both && beside ? size.width / 2 : size.width
  const width = room < 480 ? 390 : room < 760 ? 900 : 1280
  const title = scenes.find((entry) => entry.value === scene)?.label ?? items.find((item) => item.name === scene)?.title
  return (
    <div ref={box} className={cn("flex h-[36dvh] gap-px bg-border lg:h-auto lg:min-h-0 lg:flex-1", !beside && "flex-col")}>
      {(both ? (["light", "dark"] as const) : [mode]).map((one, i) => (
        <ThemedFrame key={`${scene}-${i}`} name={scene} title={`${title}, ${one}`} css={css} mode={one} width={width} className="min-h-0 min-w-0 flex-1" />
      ))}
    </div>
  )
}

function Group({ title, note, action, children }: { title: string; note?: string; action?: React.ReactNode; children: React.ReactNode }) {
  const id = React.useId()
  return (
    <section aria-labelledby={id}>
      <div className="mb-3 flex min-h-7 items-center justify-between gap-2">
        <div>
          <h2 id={id} className="text-sm font-semibold">{title}</h2>
          {note && <p className="mt-0.5 text-xs text-pretty text-muted-foreground">{note}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

/** A round radio button filled with a color. */
function Dot({ group, label, className, style, ...props }: Omit<React.ComponentProps<"input">, "type"> & { group: string; label: string }) {
  return (
    <label title={label} className="relative flex size-7 cursor-pointer rounded-full ring-offset-2 ring-offset-background has-checked:ring-2 has-checked:ring-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring pointer-coarse:size-9">
      <input type="radio" name={group} aria-label={label} className="absolute inset-0 cursor-pointer opacity-0" {...props} />
      <span aria-hidden className={cn("size-full rounded-full inset-ring inset-ring-black/10 dark:inset-ring-white/15", className)} style={style} />
    </label>
  )
}

function ColorRow({ label, value, onValueChange, extra }: { label: string; value: string; onValueChange: (value: string) => void; extra: { value: string; label: string; className?: string; style?: React.CSSProperties } }) {
  const own = value !== extra.value && !swatches.includes(value)
  const [draft, setDraft] = React.useState<string>()
  const hex = value === extra.value ? "" : value
  return (
    <>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        <Dot group={label} label={extra.label} checked={value === extra.value} onChange={() => onValueChange(extra.value)} className={extra.className} style={extra.style} />
        {swatches.map((color) => <Dot key={color} group={label} label={color} checked={value === color} onChange={() => onValueChange(color)} style={{ background: color }} />)}
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className={cn("relative size-8 shrink-0 overflow-hidden rounded-lg ring-1 ring-border has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring pointer-coarse:size-10", own && "ring-2 ring-foreground")} style={{ background: hex || "conic-gradient(from 210deg, #e2571e, #b7791f, #3f8f3a, #1f7ae0, #9a3fd5, #dc2f45, #e2571e)" }}>
          <input type="color" aria-label={`Pick any ${label.toLowerCase()}`} value={hex || "#1f7ae0"} onChange={(event) => onValueChange(event.target.value)} className="absolute inset-0 size-full cursor-pointer opacity-0" />
        </span>
        <input
          type="text"
          spellCheck={false}
          aria-label={`${label} as a hex code`}
          placeholder="Your own, like #2c6e49"
          value={draft ?? hex}
          onChange={(event) => {
            setDraft(event.target.value)
            if (/^#?[\da-f]{6}$/i.test(event.target.value.trim())) onValueChange(`#${event.target.value.trim().replace("#", "").toLowerCase()}`)
          }}
          onBlur={() => {
            // Three digits only count once someone is done typing, because six may still come.
            if (draft && /^#?[\da-f]{3}$/i.test(draft.trim()) && parseHex(draft)) onValueChange(`#${[...draft.trim().replace("#", "")].map((d) => d + d).join("").toLowerCase()}`)
            setDraft(undefined)
          }}
          className="h-8 min-w-0 flex-1 rounded-lg bg-background px-2.5 font-mono text-xs shadow-xs ring-1 ring-border outline-none ring-inset placeholder:font-sans placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-10 pointer-coarse:text-base dark:bg-input/30"
        />
      </div>
    </>
  )
}

function Moved({ light, dark }: { light?: string; dark?: string }) {
  if (!light && !dark) return null
  const chip = (hex: string) => <span className="inline-flex items-baseline gap-1 font-mono text-foreground"><span aria-hidden className="size-2.5 translate-y-px rounded-full" style={{ background: hex }} />{hex}</span>
  return (
    <p className="mt-2.5 text-xs leading-5 text-pretty text-muted-foreground">
      {light && <>Darker in light mode, {chip(light)}{dark ? ", and " : ""}</>}
      {dark && <>{light ? "lighter" : "Lighter"} in dark mode, {chip(dark)}</>}, so buttons stand out from the page.
    </p>
  )
}

function FontPick({ label, value, same, onChange }: { label: string; value: string; same?: boolean; onChange: (value: string) => void }) {
  const options = (kind: string) => (Object.keys(fonts) as FontId[]).filter((id) => fonts[id].kind === kind).map((id) => <option key={id} value={id}>{fonts[id].label}</option>)
  return (
    <label className="mb-2 flex items-center gap-3 text-[13px] last:mb-0">
      <span className="w-12 text-muted-foreground">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="h-9 min-w-0 flex-1 cursor-pointer rounded-lg bg-background px-2 text-[13px] shadow-xs ring-1 ring-border outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-10 dark:bg-muted">
        {same && <option value="same">Same as the text</option>}
        <optgroup label="Sans">{options("sans-serif")}</optgroup>
        <optgroup label="Serif">{options("serif")}</optgroup>
        <optgroup label="Monospace">{options("monospace")}</optgroup>
      </select>
    </label>
  )
}
