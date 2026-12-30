"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type GanttSegment = { start: number; end: number; kind: keyof typeof looks }
export type GanttRow = {
  id: string
  label: string
  detail?: string
  avatar?: React.ReactNode
  /** Drawn as a quiet bar behind the work. */ promised?: [number, number]
  segments: GanttSegment[]
  /** The date or result at the end of the row. */ result: string
  note?: string
  late?: boolean
}
export type GanttGroup = { title: string; rows: GanttRow[] }

const looks = {
  work: "h-3 bg-brand-500/35",
  shared: "h-3 bg-brand-600 dark:bg-brand-500",
  late: "h-3 bg-red-600 dark:bg-red-500",
  wait: "h-px bg-foreground/30",
}
const rowHeight = 48

export type HandoffGanttProps = {
  label: string
  groups: GanttGroup[]
  start: number
  end: number
  ticks: number[]
  formatTick: (value: number) => string
  /** Heading of the last column. */
  resultLabel: string
  selected?: string
  onSelect?: (id: string) => void
  className?: string
}

/** Rows joined by a line share a "shared" segment. The line runs from the end of one to the start of the next. */
export function HandoffGantt({ label, groups, start, end, ticks, formatTick, resultLabel, selected, onSelect, className }: HandoffGanttProps) {
  const at = (value: number) => ((value - start) / (end - start)) * 100
  return (
    <div role="group" aria-label={label} className={cn("w-full overflow-x-auto text-[13px]", className)}>
      <div className="min-w-[600px]">
        <div aria-hidden className="grid h-9 grid-cols-[11rem_1fr_7rem] items-center border-b border-border/70 text-xs text-muted-foreground">
          <span />
          <span className="relative h-4">
            {ticks.map((tick) => (
              <span key={tick} className={cn("absolute whitespace-nowrap", tick > start && "-translate-x-1/2")} style={{ left: `${at(tick)}%` }}>
                {formatTick(tick)}
              </span>
            ))}
          </span>
          <span className="pr-4 text-right">{resultLabel}</span>
        </div>
        {groups.map((group) => (
          <section key={group.title} aria-label={group.title}>
            <h3 className="flex h-9 items-center gap-2 border-b border-border/70 px-4 text-xs text-muted-foreground">
              {group.title}
              <span className="tabular-nums">{group.rows.length}</span>
            </h3>
            <ul>
              {group.rows.map((row, i) => {
                const mine = row.segments.find((segment) => segment.kind === "shared")
                const next = group.rows[i + 1]?.segments.find((segment) => segment.kind === "shared")
                return (
                  <li
                    key={row.id}
                    className={cn(
                      "relative grid grid-cols-[11rem_1fr_7rem] items-center border-b border-border/50 last:border-0",
                      row.id === selected && "bg-brand-500/6"
                    )}
                    style={{ height: rowHeight }}
                  >
                    <span className="flex min-w-0 items-center gap-2.5 pl-4">
                      {row.avatar}
                      <span className="min-w-0 leading-4">
                        {onSelect ? (
                          <button
                            type="button"
                            aria-pressed={row.id === selected}
                            onClick={() => onSelect(row.id)}
                            className="block max-w-full truncate rounded-sm font-medium outline-none after:absolute after:inset-0 after:z-10 focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                          >
                            {row.label}
                          </button>
                        ) : (
                          <span className="block truncate font-medium">{row.label}</span>
                        )}
                        {row.detail && <span className="block truncate text-xs text-muted-foreground">{row.detail}</span>}
                      </span>
                    </span>
                    <span aria-hidden className="relative h-full">
                      {ticks.map((tick) => (
                        <span key={tick} className="absolute inset-y-0 w-px bg-border/60" style={{ left: `${at(tick)}%` }} />
                      ))}
                      {row.promised && (
                        <span
                          className="absolute top-1/2 h-5 -translate-y-1/2 rounded-md bg-foreground/6"
                          style={{ left: `${at(row.promised[0])}%`, width: `${at(row.promised[1]) - at(row.promised[0])}%` }}
                        />
                      )}
                      {row.segments.map(
                        (segment, s) =>
                          segment.end > segment.start && (
                            <span
                              key={s}
                              className={cn(
                                "absolute top-1/2 -translate-y-1/2 rounded-[min(4px,var(--radius,4px))] border-x border-card bg-clip-padding transition-[left,width] duration-300 motion-reduce:transition-none",
                                looks[segment.kind]
                              )}
                              style={{ left: `${at(segment.start)}%`, width: `${at(segment.end) - at(segment.start)}%` }}
                            />
                          )
                      )}
                      {mine && next && (
                        <span
                          className="absolute z-[1] rounded-bl-lg border-b-[1.5px] border-l-[1.5px] border-brand-600 transition-[left,width] duration-300 motion-reduce:transition-none dark:border-brand-500"
                          style={{
                            top: rowHeight / 2,
                            height: rowHeight,
                            left: `calc(${at(mine.end)}% - 2px)`,
                            width: `max(3px, ${at(next.start) - at(mine.end)}%)`,
                          }}
                        />
                      )}
                    </span>
                    <span className="pr-4 text-right leading-4">
                      <span className="block font-medium tabular-nums">{row.result}</span>
                      {row.note && (
                        <span className={cn("block text-xs", row.late ? "text-red-700 dark:text-red-400" : "text-muted-foreground")}>{row.note}</span>
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

export function GanttLegend({ items, className }: { items: { label: string; kind: keyof typeof looks | "promised" }[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground", className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span aria-hidden className={cn("w-3.5 rounded-[3px]", item.kind === "promised" ? "h-3 bg-foreground/10" : looks[item.kind])} />
          {item.label}
        </li>
      ))}
    </ul>
  )
}
