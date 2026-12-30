import * as React from "react"
import { PackageCheck, Truck } from "lucide-react"

import { ActionLink } from "@/components/swank/action-link"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type ParcelStop = { title: string; place: string; time?: string }

export function ParcelTracker({
  order,
  arrives,
  stops,
  at,
  items,
  help,
  className,
}: {
  order: string
  arrives: string
  stops: ParcelStop[]
  /** Position of the latest stop reached. */ at: number
  items: { name: string; count: number; kind: ProductKind; color: string }[]
  help?: { label: string; href: string }
  className?: string
}) {
  const x = (i: number) => 40 + (i / (stops.length - 1)) * 520
  const y = (i: number) => 90 + Math.sin(i * 2.2) * 34
  const line = stops
    .map((_, i) => (i ? `C${(x(i - 1) + x(i)) / 2} ${y(i - 1)} ${(x(i - 1) + x(i)) / 2} ${y(i)} ${x(i)} ${y(i)}` : `M${x(0)} ${y(0)}`))
    .join("")
  const part = (at / (stops.length - 1)) * 100
  const done = at >= stops.length - 1
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-12 text-sm", className)}>
      <div className="overflow-hidden rounded-4xl bg-card shadow-xs ring-1 ring-border/70">
        <div className="flex flex-wrap items-start justify-between gap-4 p-6 pb-0 sm:p-8 sm:pb-0">
          <div>
            <p className="text-muted-foreground">Order {order}</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{done ? "It is at your door" : arrives}</h2>
          </div>
          <Badge appearance="outline" tone={done ? "green" : "blue"} dot={!done ? "live" : true}>
            {stops[at].title}
          </Badge>
        </div>
        <svg role="img" aria-label={`${at + 1} of ${stops.length} stops reached`} viewBox="0 0 600 170" className="w-full">
          <path d={line} fill="none" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" className="stroke-foreground/25" />
          <path
            d={line}
            fill="none"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray={`${part} 100`}
            className={cn(
              "transition-[stroke-dasharray] duration-1000 ease-in-out motion-reduce:transition-none",
              done ? "stroke-emerald-600" : "stroke-brand-600 dark:stroke-brand-500"
            )}
          />
          {stops.map((stop, i) => (
            <circle
              key={stop.title}
              cx={x(i)}
              cy={y(i)}
              r="7"
              strokeWidth="3"
              className={cn(
                "fill-card transition-colors duration-700",
                i <= at ? (done ? "stroke-emerald-600" : "stroke-brand-600 dark:stroke-brand-500") : "stroke-foreground/25"
              )}
            />
          ))}
          <g
            style={{ offsetPath: `path("${line}")`, offsetDistance: `${part}%`, offsetRotate: "0deg" } as React.CSSProperties}
            className="transition-[offset-distance] duration-1000 ease-in-out motion-reduce:transition-none"
          >
            <circle r="19" className={done ? "fill-emerald-600" : "fill-brand-600 dark:fill-brand-500"} />
            <g transform="translate(-9 -9)" className="text-white">
              {done ? <PackageCheck size={18} /> : <Truck size={18} />}
            </g>
          </g>
        </svg>
        <div className="grid border-t border-border/70 md:grid-cols-[1.2fr_1fr]">
          <ol className="p-6 sm:p-8">
            {stops.map((stop, i) => (
              <li
                key={stop.title}
                aria-current={i === at ? "step" : undefined}
                className={cn("relative flex gap-4 pb-6 last:pb-0", i > at && "text-muted-foreground")}
              >
                {i < stops.length - 1 && (
                  <span aria-hidden className={cn("absolute top-5 bottom-0 left-[5px] w-px", i < at ? "bg-foreground/50" : "bg-border")} />
                )}
                <span
                  aria-hidden
                  className={cn(
                    "mt-1 size-[11px] shrink-0 rounded-full",
                    i < at ? "bg-foreground" : i === at ? "bg-brand-600 ring-4 ring-brand-500/20 dark:bg-brand-500" : "bg-border"
                  )}
                />
                <span className="flex-1">
                  <span className={cn("block", i <= at && "font-medium")}>{stop.title}</span>
                  <span className="block text-muted-foreground">{stop.place}</span>
                </span>
                <time className="text-muted-foreground tabular-nums">{stop.time}</time>
              </li>
            ))}
          </ol>
          <div className="border-border/70 bg-muted/30 p-6 max-md:border-t sm:p-8 md:border-l">
            <h3 className="font-semibold">In the box</h3>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <li key={item.name} className="flex items-center gap-3">
                  <span className="size-12 rounded-xl bg-background p-1 ring-1 ring-border/70">
                    <ProductArt kind={item.kind} color={item.color} />
                  </span>
                  <span className="flex-1 font-medium">{item.name}</span>
                  <span className="text-muted-foreground tabular-nums">x{item.count}</span>
                </li>
              ))}
            </ul>
            {help && (
              <ActionLink href={help.href} tone="outline" className="mt-6 h-9 w-full text-[13px]">
                {help.label}
              </ActionLink>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
