"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { Badge, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type Evidence = { title: string; /** How far it pulls, from -1 (no) to 1 (yes). */ pull: number }

export function EvidenceLine({
  question,
  sources,
  shown = sources.length,
  className,
}: {
  question: string
  sources: Evidence[]
  /** Sources read so far. */ shown?: number
  className?: string
}) {
  const [over, setOver] = React.useState<number>()
  const levels = [0]
  sources.forEach((source, i) => levels.push(Math.max(-0.95, Math.min(0.95, levels[i] + source.pull))))
  const [w, h] = [640, 170]
  const x = (i: number) => 20 + (i / sources.length) * (w - 40)
  const y = (level: number) => h / 2 - level * (h / 2 - 12)
  const now = levels[shown]
  const path = levels
    .slice(0, shown + 1)
    .map((level, i) =>
      i ? `C${(x(i - 1) + x(i)) / 2} ${y(levels[i - 1])} ${(x(i - 1) + x(i)) / 2} ${y(level)} ${x(i)} ${y(level)}` : `M${x(0)} ${y(0)}`
    )
    .join("")
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <figcaption className="mb-3 flex items-center justify-between gap-3">
        <span className="font-semibold">{question}</span>
        <Badge tone={now > 0.15 ? "green" : now < -0.15 ? "red" : "gray"}>
          {shown < sources.length ? "Leaning " : ""}
          {now > 0.15 ? "yes" : now < -0.15 ? "no" : "unsure"}, {Math.round(50 + Math.abs(now) * 50)}% sure
        </Badge>
      </figcaption>
      <div className="relative overflow-hidden rounded-xl">
      <span aria-hidden className="absolute top-2 left-2.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">Yes</span>
      <span aria-hidden className="absolute bottom-2 left-2.5 text-[11px] font-medium text-red-700 dark:text-red-400">No</span>
      <svg role="img" aria-label="Belief after each source" viewBox={`0 0 ${w} ${h}`} className="w-full" onMouseLeave={() => setOver(undefined)}>
        <rect x="0" y="0" width={w} height={h / 2} className="fill-emerald-500/5" />
        <rect x="0" y={h / 2} width={w} height={h / 2} className="fill-red-500/5" />
        <line x1="0" x2={w} y1={h / 2} y2={h / 2} className="stroke-border" strokeDasharray="4 4" />
        {shown > 0 && <path d={`${path}V${h / 2}H${x(0)}Z`} className={now >= 0 ? "fill-emerald-500/12" : "fill-red-500/12"} />}
        <path d={path} fill="none" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={now >= 0 ? tones.green.stroke : tones.red.stroke} />
        {sources.slice(0, shown).map((source, i) => (
          <circle
            key={source.title}
            cx={x(i + 1)}
            cy={y(levels[i + 1])}
            r={over === i ? 7 : 5}
            strokeWidth="2"
            onMouseEnter={() => setOver(i)}
            className={cn("fill-card transition-[r]", source.pull >= 0 ? tones.green.stroke : tones.red.stroke)}
          />
        ))}
      </svg>
      </div>
      <ol className="mt-3 grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
        {sources.map((source, i) => (
          <li
            key={source.title}
            onMouseEnter={() => setOver(i)}
            onMouseLeave={() => setOver(undefined)}
            className={cn("flex items-center gap-2 rounded-md px-1.5 py-1 transition-[opacity,background-color]", i >= shown && "opacity-75", over === i && "bg-muted")}
          >
            <span className="w-4 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
            <span className="min-w-0 flex-1 truncate">{source.title}</span>
            {source.pull >= 0 ? (
              <ArrowUp aria-label="Pulls to yes" className="size-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <ArrowDown aria-label="Pulls to no" className="size-3.5 text-red-600 dark:text-red-400" />
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
