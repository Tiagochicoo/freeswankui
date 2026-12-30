"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type BandStat = { value: number; prefix?: string; suffix?: string; label: string; text?: string }

export function StatsBand({
  title,
  text,
  stats,
  plain,
  className,
}: {
  title: string
  text?: string
  stats: BandStat[]
  /** No panel behind the figures. */ plain?: boolean
  className?: string
}) {
  const root = React.useRef<HTMLDListElement>(null)
  const [part, setPart] = React.useState(1)
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const from = performance.now()
        const run = (now: number) => {
          const t = Math.min(1, (now - from) / 1200)
          setPart(1 - (1 - t) ** 4)
          if (t < 1) frame = requestAnimationFrame(run)
        }
        frame = requestAnimationFrame(run)
      },
      { threshold: 0.4 }
    )
    observer.observe(root.current!)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-14", className)}>
      <div
        className={cn("relative isolate overflow-hidden", !plain && "rounded-4xl bg-neutral-950 px-6 py-12 text-white ring-1 ring-white/10 sm:px-12")}
      >
        {!plain && (
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(50%_80%_at_85%_0%,--alpha(var(--color-blue-500)/45%),transparent),radial-gradient(40%_70%_at_10%_110%,--alpha(var(--color-violet-500)/40%),transparent)]"
          />
        )}
        <h2 className="max-w-xl text-3xl leading-[1.12] font-semibold tracking-[-0.035em] text-balance sm:text-4xl">{title}</h2>
        {text && <p className={cn("mt-3 max-w-lg leading-7", plain ? "text-muted-foreground" : "text-white/65")}>{text}</p>}
        <dl ref={root} className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:auto-cols-fr md:grid-flow-col md:grid-cols-none">
          {stats.map((stat) => (
            <div key={stat.label} className={cn("flex flex-col border-l pl-5", plain ? "border-border" : "border-white/20")}>
              <dt className="order-2 mt-2 text-sm font-medium">{stat.label}</dt>
              <dd className="order-1 text-4xl font-semibold tracking-[-0.045em] tabular-nums sm:text-5xl">
                <span aria-hidden>
                  {stat.prefix}
                  {(stat.value * part).toLocaleString("en-US", {
                    maximumFractionDigits: stat.value % 1 ? 1 : 0,
                    minimumFractionDigits: stat.value % 1 ? 1 : 0,
                  })}
                  {stat.suffix}
                </span>
                <span className="sr-only">
                  {stat.prefix}
                  {stat.value}
                  {stat.suffix}
                </span>
              </dd>
              {stat.text && (
                <dd className={cn("order-3 mt-1 text-sm leading-5.5", plain ? "text-muted-foreground" : "text-white/60")}>{stat.text}</dd>
              )}
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
