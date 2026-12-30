"use client"

import { AgentMark } from "@/components/swank/agent-mark"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type RoadmapItem = {
  id: string
  title: string
  agent: string
  /** Weeks from the start. */ start: number
  end: number
  /** 0 to 1 */ progress: number
  /** Extra weeks it will take. */ late?: number
}

export function TeamGantt({
  groups,
  weeks,
  now,
  labels,
  className,
}: {
  groups: { name: string; items: RoadmapItem[] }[]
  weeks: number
  now: number
  /** Month names and the week each starts. */ labels: { label: string; week: number }[]
  className?: string
}) {
  const [box, room] = useWidth<HTMLDivElement>()
  const tight = room > 0 && room < 520
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div ref={box} className="relative">
        <div aria-hidden className="relative h-6 text-xs text-muted-foreground">
          {labels.map((item) => (
            <span key={item.label} className="absolute" style={{ left: `${(item.week / weeks) * 100}%` }}>
              {item.label}
            </span>
          ))}
        </div>
        {labels.map((item) => (
          <span
            key={item.label}
            aria-hidden
            className="absolute top-6 bottom-0 border-l border-border/70"
            style={{ left: `${(item.week / weeks) * 100}%` }}
          />
        ))}
        {/* Drawn before the bars, so it runs behind their names. */}
        <span
          aria-hidden
          className="pointer-events-none absolute top-6 bottom-0 w-px bg-red-500/70 before:absolute before:-top-1 before:-left-[3.5px] before:size-2 before:rounded-full before:bg-red-500"
          style={{ left: `${(now / weeks) * 100}%` }}
        />
        {groups.map((group) => (
          <section key={group.name} className="relative border-t border-border/70 py-2">
            <h3 className="mb-1.5 text-xs font-medium">
              <span className="bg-card pr-2">{group.name}</span>
            </h3>
            <ul className={tight ? "space-y-3 pb-1" : "space-y-1.5"}>
              {group.items.map((item) =>
                tight ? (
                  <li key={item.id}>
                    <p className="mb-1.5 flex items-center gap-2">
                      <AgentMark name={item.agent} />
                      <span className="relative z-10 min-w-0 truncate bg-card pr-1.5 font-medium">{item.title}</span>
                      <span className="ml-auto shrink-0 bg-card pl-2 text-xs text-muted-foreground tabular-nums">
                        {item.late && <span className="mr-2 text-amber-800 dark:text-amber-400">+{item.late}w</span>}
                        {Math.round(item.progress * 100)}%
                      </span>
                    </p>
                    <span aria-hidden className="relative block h-3">
                      {item.late && (
                        <span
                          className="absolute inset-y-0 rounded-r-full border border-l-0 border-dashed border-amber-500 bg-amber-500/12"
                          style={{ left: `${(item.end / weeks) * 100}%`, width: `${(item.late / weeks) * 100}%` }}
                        />
                      )}
                      <span
                        className={cn("absolute inset-y-0 overflow-hidden rounded-full bg-card ring-1 ring-foreground/15 ring-inset", item.late && "rounded-r-none")}
                        style={{ left: `${(item.start / weeks) * 100}%`, width: `${((item.end - item.start) / weeks) * 100}%` }}
                      >
                        <span className="absolute inset-y-0 left-0 bg-blue-500/70" style={{ width: `${item.progress * 100}%` }} />
                      </span>
                    </span>
                  </li>
                ) : (
                <li key={item.id} className="relative h-9">
                  {item.late && (
                    <span
                      aria-hidden
                      className="absolute inset-y-0 rounded-r-[10px] border border-l-0 border-dashed border-amber-500 bg-amber-500/12"
                      style={{ left: `${(item.end / weeks) * 100}%`, width: `${(item.late / weeks) * 100}%` }}
                    />
                  )}
                  <span
                    title={`${item.title}, ${Math.round(item.progress * 100)}% done${item.late ? `, ${item.late} weeks late` : ""}`}
                    className={cn(
                      "absolute inset-y-0 flex items-center gap-2 overflow-hidden rounded-[10px] bg-card px-2.5 shadow-xs ring-1 ring-border ring-inset",
                      item.late && "rounded-r-none"
                    )}
                    style={{ left: `${(item.start / weeks) * 100}%`, width: `${((item.end - item.start) / weeks) * 100}%` }}
                  >
                    <span aria-hidden className="absolute inset-y-0 left-0 bg-blue-500/15" style={{ width: `${item.progress * 100}%` }} />
                    <AgentMark name={item.agent} className="relative" />
                    <span className="relative truncate font-medium">{item.title}</span>
                    {item.late && <span className="relative ml-auto shrink-0 text-xs text-amber-800 dark:text-amber-400">+{item.late}w</span>}
                  </span>
                </li>
                )
              )}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
