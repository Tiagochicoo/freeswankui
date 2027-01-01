"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type TraceStep = { id: string; title: string; /** Such as a year or a number. */ mark?: string; content: React.ReactNode }

export type ScrollTraceProps = {
  steps: TraceStep[]
  /** How far down the screen the line ends, from 0 to 1. */
  focus?: number
  className?: string
}

/** The nearest parent that scrolls, or the page. */
function scroller(node: HTMLElement) {
  for (let up = node.parentElement; up && up !== document.body; up = up.parentElement)
    if (/auto|scroll/.test(getComputedStyle(up).overflowY)) return up
  return null
}

export function ScrollTrace({ steps, focus = 0.6, className }: ScrollTraceProps) {
  const root = React.useRef<HTMLOListElement>(null)
  const [reached, setReached] = React.useState(0)
  React.useEffect(() => {
    const node = root.current!
    const parent = scroller(node)
    const target = parent ?? window
    let frame = 0
    const measure = () => {
      frame = 0
      const area = node.getBoundingClientRect()
      const view = parent?.getBoundingClientRect() ?? { top: 0, height: innerHeight }
      const spare = parent ? parent.scrollHeight - parent.clientHeight : document.documentElement.scrollHeight - innerHeight
      const scrolled = parent ? parent.scrollTop : scrollY
      // The aim moves to the bottom near the end, or the last part could never be reached.
      const tail = view.height * (1 - focus)
      const late = spare > 0 ? Math.max(0, 1 - (spare - scrolled) / Math.max(1, tail)) : 1
      const line = view.top + view.height * (focus + (1 - focus) * late)
      const length = Math.min(area.height, Math.max(0, line - area.top))
      node.style.setProperty("--trace", `${length}px`)
      setReached([...node.children].filter((child) => child instanceof HTMLLIElement && child.offsetTop + 14 <= length).length)
    }
    const ask = () => (frame ||= requestAnimationFrame(measure))
    measure()
    const sizes = new ResizeObserver(ask)
    sizes.observe(node)
    target.addEventListener("scroll", ask, { passive: true })
    addEventListener("resize", ask)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      target.removeEventListener("scroll", ask)
      removeEventListener("resize", ask)
    }
  }, [focus])
  return (
    <ol ref={root} className={cn("relative w-full text-[13px]", className)}>
      <span aria-hidden className="absolute inset-y-0 left-[13px] w-0.5 rounded-full bg-foreground/10" />
      <span
        aria-hidden
        className="absolute top-0 left-[13px] h-(--trace) w-0.5 rounded-full bg-linear-to-b from-brand-500/0 via-brand-500 to-brand-400 shadow-[0_0_12px_var(--brand-500)] transition-[height] duration-200 ease-out after:absolute after:-bottom-1 after:-left-[3px] after:size-2 after:rounded-full after:bg-brand-400 motion-reduce:transition-none"
      />
      {steps.map((step, i) => {
        const on = i < reached
        return (
          <li key={step.id} className="relative pb-10 pl-12 last:pb-2">
            <span
              aria-hidden
              className={cn(
                "absolute top-0 left-0 flex size-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums ring-4 ring-background transition-[background-color,color,scale] duration-300 motion-reduce:transition-none",
                on ? "scale-105 bg-brand-600 text-white dark:bg-brand-500" : "bg-muted text-muted-foreground"
              )}
            >
              {i + 1}
            </span>
            <div className={cn("transition-opacity duration-500 motion-reduce:transition-none", on ? "opacity-100" : "opacity-55")}>
              {step.mark && (
                <p
                  className={cn(
                    "text-xs leading-7 font-semibold transition-colors",
                    on ? "text-brand-700 dark:text-brand-400" : "text-muted-foreground"
                  )}
                >
                  {step.mark}
                </p>
              )}
              <h3 className={cn("text-xl leading-7 font-semibold tracking-[-0.025em] text-balance", !step.mark && "pt-px")}>{step.title}</h3>
              <div className="mt-1.5 text-sm leading-5.5 text-pretty text-muted-foreground">{step.content}</div>
            </div>
          </li>
        )
      })}
    </ol>
  )
}
