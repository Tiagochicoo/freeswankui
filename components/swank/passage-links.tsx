"use client"

import * as React from "react"

import { tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type SourceField = { name: string; value?: string; type: string; /** The exact words in the document. */ from?: string }

export function PassageLinks({ text, fields, className }: { text: string; fields: SourceField[]; className?: string }) {
  const root = React.useRef<HTMLDivElement>(null)
  const [lines, setLines] = React.useState<{ name: string; d: string; x: number; y: number }[]>([])
  const [over, setOver] = React.useState<string>()
  React.useLayoutEffect(() => {
    const draw = () => {
      const base = root.current!.getBoundingClientRect()
      const edge = root.current!.querySelector("p")!.getBoundingClientRect().right - base.left
      // Lines run below the words, one lane for each mark on a row, and turn at the edge of the page.
      const lanes = new Map<number, number>()
      setLines(
        fields.flatMap((field) => {
          const a = root.current!.querySelector(`[data-from="${field.name}"]`)?.getClientRects()
          const b = root.current!.querySelector(`[data-field="${field.name}"]`)?.getBoundingClientRect()
          if (!a?.length || !b || b.left < a[a.length - 1].right) return []
          const last = a[a.length - 1]
          const row = Math.round(last.bottom)
          const lane = lanes.get(row) ?? 0
          lanes.set(row, lane + 1)
          const [x1, y1, x2, y2] = [
            last.left - base.left + 2,
            last.bottom - base.top + 1 + lane * 3,
            b.left - base.left,
            b.top + b.height / 2 - base.top,
          ]
          return [{ name: field.name, d: `M${x1} ${y1}H${edge}C${(edge + x2) / 2} ${y1} ${(edge + x2) / 2} ${y2} ${x2} ${y2}`, x: x2, y: y2 }]
        })
      )
    }
    draw()
    const watch = new ResizeObserver(draw)
    watch.observe(root.current!)
    return () => watch.disconnect()
  }, [fields])
  const found = fields
    .flatMap((field) => {
      const at = field.from ? text.indexOf(field.from) : -1
      return at < 0 ? [] : [{ field, at }]
    })
    .toSorted((a, b) => a.at - b.at)
  let at = 0
  const parts = found.flatMap(({ field, at: start }) => {
    if (start < at) return []
    const before = text.slice(at, start)
    at = start + field.from!.length
    return [before, field]
  })
  return (
    <div ref={root} className={cn("relative grid w-full gap-6 text-[13px] sm:grid-cols-[1.2fr_1fr] sm:gap-20", className)}>
      <p className="rounded-2xl bg-card p-5 leading-7 whitespace-pre-wrap shadow-xs ring-1 ring-border/70">
        {parts.map((part, i) =>
          typeof part === "string" ? (
            part
          ) : (
            <mark
              key={i}
              data-from={part.name}
              onMouseEnter={() => setOver(part.name)}
              onMouseLeave={() => setOver(undefined)}
              className={cn("rounded-sm bg-brand-500/15 px-0.5 text-foreground transition-colors", over === part.name && "bg-brand-500/35")}
            >
              {part.from}
            </mark>
          )
        )}
        {text.slice(at)}
      </p>
      <dl className="space-y-2 self-center">
        {fields.map((field) => (
          <div
            key={field.name}
            data-field={field.name}
            onMouseEnter={() => setOver(field.name)}
            onMouseLeave={() => setOver(undefined)}
            className={cn(
              "relative z-10 rounded-xl bg-card px-3 py-2 shadow-xs ring-1 ring-border/70 transition-shadow",
              over === field.name && "ring-brand-500"
            )}
          >
            <dt className="flex justify-between text-xs text-muted-foreground">
              {field.name}
              <span>{field.type}</span>
            </dt>
            <dd className={cn("truncate font-medium", !field.value && "font-normal text-amber-700 dark:text-amber-400")}>
              {field.value ?? "Not in the text"}
            </dd>
          </div>
        ))}
      </dl>
      <svg aria-hidden className="pointer-events-none absolute inset-0 size-full max-sm:hidden">
        {lines.map((line) => (
          <path
            key={line.name}
            d={line.d}
            fill="none"
            strokeWidth="1.5"
            className={cn("transition-opacity", tones.blue.stroke)}
            opacity={!over ? 0.6 : over === line.name ? 1 : 0.1}
          />
        ))}
        {lines.map((line) => (
          <circle key={line.name} cx={line.x - 1} cy={line.y} r="3" className="fill-brand-600 transition-opacity dark:fill-brand-500" opacity={!over || over === line.name ? 1 : 0.2} />
        ))}
      </svg>
    </div>
  )
}
