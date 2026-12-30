"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type CareerStop = { role: string; place: string; from: string; to?: string; text: string; points?: string[]; mark: React.ReactNode }

export function CareerPath({ title, stops, className }: { title: string; stops: CareerStop[]; className?: string }) {
  const list = React.useRef<HTMLOListElement>(null)
  const [filled, setFilled] = React.useState(0)
  const [open, setOpen] = React.useState<number | undefined>(0)
  React.useEffect(() => {
    const read = () => {
      const box = list.current?.getBoundingClientRect()
      if (box) setFilled(Math.min(1, Math.max(0, (innerHeight * 0.7 - box.top) / box.height)))
    }
    read()
    addEventListener("scroll", read, { passive: true, capture: true })
    addEventListener("resize", read)
    return () => {
      removeEventListener("scroll", read, { capture: true })
      removeEventListener("resize", read)
    }
  }, [])
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-16", className)}>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{title}</h2>
      <ol ref={list} className="relative mt-10">
        <li aria-hidden className="absolute top-4 bottom-10 left-5.5 w-0.5 -translate-x-1/2 rounded-full bg-border">
          <span className="block w-full rounded-full bg-foreground transition-[height] duration-200" style={{ height: `${filled * 100}%` }} />
        </li>
        {stops.map((stop, i) => {
          const now = !stop.to
          const on = open === i
          return (
            <li key={`${stop.place}${stop.from}`} className="relative flex gap-5 pb-8 last:bg-background last:pb-0">
              <span
                className={cn(
                  "relative z-10 flex size-11 shrink-0 items-center justify-center rounded-2xl ring-4 ring-background [&_svg]:size-5",
                  now ? "bg-foreground text-background" : "bg-muted"
                )}
              >
                {stop.mark}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-lg font-semibold tracking-[-0.02em]">{stop.role}</h3>
                  <p className="text-sm text-muted-foreground tabular-nums">
                    {stop.from} to {stop.to ?? "now"}
                  </p>
                </div>
                <p className="text-sm font-medium text-muted-foreground">{stop.place}</p>
                <p className="mt-2.5 leading-7 text-pretty">{stop.text}</p>
                {stop.points && (
                  <>
                    <Collapse open={on}>
                      <ul className="space-y-2 pt-3 text-[15px] leading-6 text-muted-foreground">
                        {stop.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/30" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </Collapse>
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setOpen(on ? undefined : i)}
                      className="mt-3 flex items-center gap-1.5 rounded-sm text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <ChevronDown aria-hidden className={cn("size-4 transition-transform", on && "rotate-180")} />
                      {on ? "Less" : "What I did there"}
                    </button>
                  </>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
