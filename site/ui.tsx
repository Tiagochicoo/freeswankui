import * as React from "react"
import { Check, Copy, Moon, Sun } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"
import { demos, type Item } from "./catalog"
import { stages, type StageEvent } from "./stage"

export const repo = "Tiagochicoo/freeswankui"
export const managers = ["npm", "pnpm", "yarn", "bun"] as const
export type Manager = (typeof managers)[number]
const runners: Record<Manager, string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx --bun" }
export const addCommand = (source: string, manager: Manager = "npm") => `${runners[manager]} shadcn@latest add ${source}`
export const installCommand = (name: string, manager: Manager = "npm") => addCommand(`${repo}/${name}`, manager)

export type Theme = "light" | "dark"
const ThemeContext = React.createContext<{ theme: Theme; toggle: () => void }>({ theme: "light", toggle: () => {} })
export const useTheme = () => React.useContext(ThemeContext)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = React.useState<Theme>(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"))
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark"
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem("theme", next)
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
    setTheme(next)
  }
  return <ThemeContext value={{ theme, toggle }}>{children}</ThemeContext>
}

export function ThemeButton() {
  const { theme, toggle } = useTheme()
  return (
    <SwankButton variant="ghost" size="icon" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} onClick={toggle}>
      {theme === "dark" ? <Sun /> : <Moon />}
    </SwankButton>
  )
}

export function Logo() {
  return (
    <a href="#/" className="flex items-center gap-2 rounded-md font-semibold tracking-[-0.02em] outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <svg aria-hidden viewBox="0 0 32 32" className="size-6">
        <rect width="32" height="32" rx="9" className="fill-foreground" />
        <path d="M21 11.500c-1-2-3-3-5-3-3 0-5 1.500-5 4 0 5 10 3 10 8 0 2.500-2 4-5 4-2.500 0-4.500-1-5.500-3" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-background" />
      </svg>
      FreeSwankUI
    </a>
  )
}

const linkStyles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/85",
  plain: "bg-muted text-foreground hover:bg-muted/70",
  quiet: "text-muted-foreground hover:text-foreground",
}

export function LinkButton({ look = "plain", className, ...props }: React.ComponentProps<"a"> & { look?: keyof typeof linkStyles }) {
  return (
    <a
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 text-[13px] font-medium whitespace-nowrap outline-none transition-[background-color,color,scale] duration-150 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
        linkStyles[look],
        className
      )}
      {...props}
    />
  )
}

export function useCopy() {
  const [copied, setCopied] = React.useState(false)
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return [copied, copy] as const
}

export function Install({ item, className }: { item: Pick<Item, "name" | "title">; className?: string }) {
  const [copied, copy] = useCopy()
  const command = installCommand(item.name)
  return (
    <div className={cn("flex min-w-0 items-center gap-2 rounded-xl bg-muted py-1.5 pr-1.5 pl-3.5", className)}>
      <code tabIndex={0} className="min-w-0 flex-1 overflow-x-auto rounded py-1 text-left font-mono text-xs whitespace-nowrap outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-ring">
        {command}
      </code>
      <SwankButton variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : `Copy install command for ${item.title}`} onClick={() => copy(command)}>
        {copied ? <Check /> : <Copy />}
      </SwankButton>
    </div>
  )
}

/** Keeps one broken preview from blanking the site. */
export class Boundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <p className="p-6 text-center text-sm text-muted-foreground">This could not load. Reload the page to try again.</p> : this.props.children
  }
}

export function useSize<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [size, setSize] = React.useState({ width: 0, height: 0 })
  React.useEffect(() => {
    const node = ref.current!
    const observer = new ResizeObserver(() => setSize({ width: node.offsetWidth, height: node.offsetHeight }))
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return [ref, size] as const
}

/** True while the element is near the screen, so a long grid only runs the previews around you. */
export function useNear<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [near, setNear] = React.useState(false)
  React.useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: "300px" })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return [ref, near] as const
}

export const previewUrl = (name: string, theme: Theme) => `./?frame=${theme}-${name}#/preview/${name}?theme=${theme}`

/** A real page in an iframe, laid out at `width` and scaled to fill its box. */
export function ScaledFrame({ name, title, theme, width = 1440, src = previewUrl(name, theme) }: { name: string; title: string; theme: Theme; width?: number; src?: string }) {
  const [box, size] = useSize<HTMLDivElement>()
  const scale = size.width / width
  const [loaded, setLoaded] = React.useState<Theme>()
  return (
    <div ref={box} className="absolute inset-0 overflow-hidden bg-background">
      {loaded !== theme && loading}
      {scale > 0 && (
        <iframe
          key={theme}
          title={title}
          tabIndex={-1}
          src={src}
          onLoad={() => setLoaded(theme)}
          className="pointer-events-none absolute top-0 left-0 origin-top-left"
          style={{ width, height: size.height / scale, transform: `scale(${scale})` }}
        />
      )}
    </div>
  )
}

const loading = <div aria-hidden className="absolute inset-0 animate-pulse bg-muted/60 motion-reduce:animate-none" />

/** An iframe with a demo in its open state. It reports how much room it needs. */
function StagedDemo({ item }: { item: Item }) {
  const { theme } = useTheme()
  const [box, size] = useSize<HTMLDivElement>()
  const [ready, setReady] = React.useState<{ theme: Theme; width: number }>()
  const attach = React.useCallback(
    (frame: HTMLIFrameElement | null) => {
      const onStage = (event: Event) => setReady({ theme, width: (event as StageEvent).detail })
      frame?.addEventListener("stage", onStage)
      return () => frame?.removeEventListener("stage", onStage)
    },
    [theme]
  )
  const shown = ready?.theme === theme
  const width = shown ? ready.width : 800
  const scale = Math.min(1, size.width / width)
  return (
    <div ref={box} inert className="absolute inset-0 overflow-hidden">
      {!shown && loading}
      {scale > 0 && (
        <iframe
          key={theme}
          ref={attach}
          title={`${item.title} preview`}
          tabIndex={-1}
          src={`${previewUrl(item.name, theme)}&open`}
          className={cn("pointer-events-none absolute top-1/2 left-1/2 transition-opacity duration-200", !shown && "opacity-0")}
          style={{ width, height: width / 1.6, transform: `translate(-50%, -50%) scale(${scale})` }}
        />
      )}
    </div>
  )
}

/** Any item, all of it, scaled to fit its box. */
export function Preview({ item }: { item: Item }) {
  const { theme } = useTheme()
  if (item.kind === "page") return <ScaledFrame name={item.name} title={`${item.title} preview`} theme={theme} />
  return stages[item.name] ? <StagedDemo item={item} /> : <ScaledDemo item={item} />
}

/** A demo scaled to fit its box. */
export function ScaledDemo({ item }: { item: Item }) {
  const [box, outer] = useSize<HTMLDivElement>()
  const [content, inner] = useSize<HTMLDivElement>()
  const Demo = demos[item.name]
  const width = item.wide ? 760 : 440
  const pad = 12
  const scale = Math.min(1, (outer.width - pad * 2) / width, inner.height ? (outer.height - pad * 2) / inner.height : 1)
  const top = Math.max(pad, (outer.height - inner.height * scale) / 2)
  const ready = Boolean(inner.height && outer.width)
  return (
    <div ref={box} inert className="absolute inset-0 overflow-hidden">
      {!ready && loading}
      <div
        ref={content}
        className="absolute left-1/2 flex origin-top justify-center"
        style={{ width, top, transform: `translateX(-50%) scale(${scale > 0 ? scale : 1})`, visibility: ready ? "visible" : "hidden" }}
      >
        <Boundary>
          <React.Suspense>{Demo && <Demo />}</React.Suspense>
        </Boundary>
      </div>
    </div>
  )
}

/** A grid card. The preview loads when the card comes near the screen. */
export function ItemCard({ item, className }: { item: Item; className?: string }) {
  const [ref, near] = useNear<HTMLDivElement>()
  const [copied, copy] = useCopy()
  return (
    <article className={cn("group relative min-w-0 rounded-2xl bg-card p-1.5 ring-1 ring-border/70 transition-shadow duration-200 hover:shadow-lg hover:ring-border dark:hover:shadow-none", className)}>
      <div ref={ref} className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted/50 ring-1 ring-border/50 dark:bg-background">
        {near && <Preview item={item} />}
      </div>
      <div className="flex items-center gap-3 px-2.5 pt-2.5 pb-1.5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium">
            <a href={`#/components/${item.name}`} className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring">
              {item.title}
            </a>
          </h3>
          <p className="truncate text-[13px] text-muted-foreground">{item.description}</p>
        </div>
        <SwankButton
          variant="secondary"
          size="icon-sm"
          className="relative z-10 rounded-full"
          aria-label={copied ? "Copied" : `Copy install command for ${item.title}`}
          title="Copy install command"
          onClick={() => copy(installCommand(item.name))}
        >
          {copied ? <Check /> : <Copy />}
        </SwankButton>
      </div>
    </article>
  )
}
