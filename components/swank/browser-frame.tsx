import * as React from "react"
import { ChevronLeft, ChevronRight, Globe, Lock, PanelLeft, Plus, RotateCw, Share, X } from "lucide-react"

import { cn } from "@/lib/utils"

export type BrowserTab = { title: string; icon?: React.ReactNode }

/** A browser window around a screenshot or a live piece of your app. Pass `onActiveChange` to make its tabs work. */
export function BrowserFrame({
  url,
  tabs = [],
  active = 0,
  onActiveChange,
  loading = false,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  url: string
  tabs?: (string | BrowserTab)[]
  /** Index of the tab in front. */
  active?: number
  /** Runs when a tab is chosen. Without it the window is only decoration. */
  onActiveChange?: (index: number) => void
  /** Shows a progress line under the address. */
  loading?: boolean
}) {
  const id = React.useId()
  const strip = React.useRef<HTMLDivElement>(null)
  const list = tabs.map((tab) => (typeof tab === "string" ? { title: tab } : tab)) as BrowserTab[]
  const live = !!onActiveChange && list.length > 0
  const go = (index: number) => {
    const next = (index + list.length) % list.length
    onActiveChange!(next)
    strip.current?.querySelectorAll<HTMLElement>("[role=tab]")[next]?.focus()
  }
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-xl bg-card shadow-[0_1px_1px_rgb(0_0_0/0.06),0_4px_8px_-2px_rgb(0_0_0/0.08),0_24px_48px_-12px_rgb(0_0_0/0.22)] ring-1 ring-black/10 dark:shadow-[0_24px_48px_-12px_rgb(0_0_0/0.8)] dark:ring-white/12",
        className
      )}
      {...props}
    >
      <div aria-hidden={!live || undefined} className="shrink-0 select-none">
        <div className="flex h-10 items-end bg-linear-to-b from-[#e9e9ec] to-[#dedee2] pr-3 shadow-[inset_0_1px_0_rgb(255_255_255/0.8)] dark:from-[#2b2b2e] dark:to-[#202022] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]">
          <div aria-hidden className="mr-4 ml-3.5 flex gap-2 self-center">
            {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
              <span key={color} className="size-3 rounded-full shadow-[inset_0_0_0_0.5px_rgb(0_0_0/0.2),inset_0_1px_1px_rgb(255_255_255/0.45)]" style={{ background: color }} />
            ))}
          </div>
          <div ref={strip} role={live ? "tablist" : undefined} aria-label={live ? "Browser tabs" : undefined} className="flex min-w-0 flex-1 items-end">
            {list.map((tab, i) => {
              const front = i === active
              const Tag = live ? "button" : "span"
              return (
                <Tag
                  key={i}
                  {...(live && {
                    type: "button" as const,
                    role: "tab",
                    "aria-selected": front,
                    "aria-controls": `${id}-page`,
                    tabIndex: front ? 0 : -1,
                    onClick: () => onActiveChange(i),
                    onKeyDown: (event: React.KeyboardEvent) => {
                      const step = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: list.length - 1 }[event.key]
                      if (step === undefined) return
                      event.preventDefault()
                      go(step)
                    },
                  })}
                  className={cn(
                    "group/tab relative flex h-8 min-w-0 max-w-44 flex-1 items-center gap-2 rounded-t-[10px] pr-2 pl-3 text-left text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                    // The feet that flow into the bar below.
                    front && "z-10 bg-card font-medium text-foreground before:absolute before:right-full before:bottom-0 before:size-2.5 before:bg-[radial-gradient(circle_at_0_0,transparent_9.5px,var(--card)_10px)] after:absolute after:bottom-0 after:left-full after:size-2.5 after:bg-[radial-gradient(circle_at_100%_0,transparent_9.5px,var(--card)_10px)]",
                    !front && "text-foreground/65",
                    !front && live && "hover:text-foreground"
                  )}
                >
                  <span className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-3.5">{tab.icon ?? <Globe className="opacity-60" />}</span>
                  <span className="min-w-0 flex-1 truncate">{tab.title}</span>
                  <X className={cn("size-3 shrink-0 opacity-50", !front && "opacity-0")} />
                  {!front && i !== active - 1 && i < list.length - 1 && <span className="absolute top-2 right-0 h-4 w-px bg-foreground/15" />}
                </Tag>
              )
            })}
            <Plus className="mb-2 ml-3 size-4 shrink-0 text-foreground/60" />
          </div>
        </div>
        <div className="relative flex h-11 items-center gap-3 border-b border-border/80 bg-card px-3.5 text-muted-foreground">
          <PanelLeft className="hidden size-4 sm:block" />
          <ChevronLeft className="size-4" />
          <ChevronRight className="-ml-1 size-4 opacity-40" />
          <RotateCw className="size-3.5" />
          <span className="mx-auto flex h-7 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg bg-muted px-3 text-xs text-foreground/80 shadow-[inset_0_1px_1px_rgb(0_0_0/0.05)] sm:max-w-3/5">
            <Lock className="size-3 shrink-0 opacity-70" />
            <span className="truncate">{url}</span>
          </span>
          <Share className="hidden size-4 sm:block" />
          <span className="hidden size-5 rounded-full bg-linear-to-br from-indigo-400 to-indigo-600 shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] sm:block" />
          <span className={cn("absolute bottom-0 left-0 h-0.5 bg-indigo-500 transition-[width,opacity] duration-700 ease-out motion-reduce:transition-none", loading ? "w-4/5" : "w-full opacity-0")} />
        </div>
      </div>
      <div id={`${id}-page`} role={live ? "tabpanel" : undefined} aria-label={live ? list[active]?.title : undefined} className="min-h-0 flex-1">
        {children}
      </div>
    </div>
  )
}
