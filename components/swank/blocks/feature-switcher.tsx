"use client"

import * as React from "react"


import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type SwitcherItem = { title: string; text: string; icon: React.ReactNode; picture: React.ReactNode }

export function FeatureSwitcher({
  heading,
  items,
  seconds = 6,
  className,
}: {
  heading?: React.ReactNode
  items: SwitcherItem[]
  /** Time per feature. */ seconds?: number
  className?: string
}) {
  const [at, setAt] = React.useState(0)
  const [manual, setManual] = React.useState(false)
  const id = React.useId()
  React.useEffect(() => {
    if (manual || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setTimeout(() => setAt((at + 1) % items.length), seconds * 1000)
    return () => clearTimeout(timer)
  }, [at, manual, seconds, items.length])
  const pick = (i: number) => {
    setManual(true)
    setAt(i)
  }
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-16", className)}>
      {heading && <div className="mb-12">{heading}</div>}
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.25fr] md:gap-12">
        <div role="tablist" aria-orientation="vertical" className="space-y-1">
          {items.map((item, i) => (
            <button
              key={item.title}
              id={`${id}t${i}`}
              type="button"
              role="tab"
              aria-selected={at === i}
              aria-controls={`${id}p`}
              tabIndex={at === i ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(event) => {
                const by = { ArrowDown: 1, ArrowUp: -1 }[event.key]
                if (!by) return
                event.preventDefault()
                const next = (i + by + items.length) % items.length
                pick(next)
                ;(event.currentTarget.parentElement!.children[next] as HTMLElement).focus()
              }}
              className="relative block w-full overflow-hidden rounded-2xl p-4 text-left transition-colors outline-none hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring aria-selected:bg-muted/70"
            >
              <span className="flex items-center gap-3 [&_svg]:size-4.5">
                <span className={cn("transition-colors", at === i ? "text-brand-600 dark:text-brand-400" : "text-muted-foreground")}>{item.icon}</span>
                <span className={cn("font-semibold tracking-[-0.01em]", at !== i && "text-muted-foreground")}>{item.title}</span>
              </span>
              <Collapse open={at === i}>
                <span className="block pt-2 pl-7.5 text-sm leading-6 text-muted-foreground">{item.text}</span>
              </Collapse>
              {at === i && !manual && (
                <span aria-hidden className="absolute inset-x-4 bottom-0 h-0.5 overflow-hidden rounded-full motion-reduce:hidden">
                  <span
                    className="block h-full origin-left animate-[swank-fill_linear_both] rounded-full bg-brand-600 dark:bg-brand-500"
                    style={{ animationDuration: `${seconds}s` }}
                  />
                </span>
              )}
            </button>
          ))}
        </div>
        <div
          id={`${id}p`}
          role="tabpanel"
          aria-labelledby={`${id}t${at}`}
          className="relative aspect-4/3 overflow-hidden rounded-3xl bg-muted shadow-xs ring-1 ring-border/70"
        >
          <div
            key={at}
            className="absolute inset-0 transition-[opacity,scale] duration-500 motion-reduce:transition-none starting:scale-103 starting:opacity-0"
          >
            {items[at].picture}
          </div>
        </div>
      </div>
      <style>{"@keyframes swank-fill { from { transform: scaleX(0) } }"}</style>
    </section>
  )
}
