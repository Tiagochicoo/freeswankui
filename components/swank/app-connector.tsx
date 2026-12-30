"use client"

import * as React from "react"
import { Check, Search, Sparkles } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type Integration = { id: string; name: string; summary: string; group: string; icon: React.ReactNode; can: string[] }

export function AppConnector({
  items,
  connected,
  mark = <Sparkles />,
  onToggle,
  className,
}: {
  items: Integration[]
  /** Ids of the connected services. */ connected: string[]
  onToggle: (id: string) => void
  /** Your own logo, on the left of the link. */
  mark?: React.ReactNode
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [picked, setPicked] = React.useState(items[0].id)
  const found = items.filter((item) => `${item.name} ${item.group}`.toLowerCase().includes(query.toLowerCase()))
  const item = items.find((entry) => entry.id === picked) ?? items[0]
  const on = connected.includes(item.id)
  const tile = "flex size-12 items-center justify-center rounded-[14px] bg-background bg-linear-to-b from-foreground/0 to-foreground/4 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_14px_-4px_rgb(0_0_0/0.12)] ring-1 ring-foreground/10 dark:from-white/9 dark:to-white/3 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.08)] [&_svg]:size-5"
  return (
    <section
      className={cn(
        "grid w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70 sm:grid-cols-[15rem_1fr]",
        className
      )}
    >
      <div className="border-border/70 max-sm:border-b sm:border-r">
        <label className="flex h-11 items-center gap-2 border-b border-border/70 px-4">
          <Search aria-hidden className="size-3.5 text-muted-foreground" />
          <input
            aria-label="Search services"
            placeholder="Search services"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </label>
        <ul className="h-64 overflow-y-auto p-1.5 max-sm:h-44">
          {found.map((entry, i) => (
            <React.Fragment key={entry.id}>
              {entry.group !== found[i - 1]?.group && <li className="px-2 pt-2 pb-1 text-[11px] text-muted-foreground">{entry.group}</li>}
              <li>
                <button
                  type="button"
                  aria-pressed={entry.id === picked}
                  onClick={() => setPicked(entry.id)}
                  className="flex h-9 w-full pointer-coarse:h-10 items-center gap-2.5 rounded-lg px-2 text-left font-medium outline-none cursor-pointer transition-colors hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground/7 [&_svg]:size-4 [&_svg]:text-muted-foreground aria-pressed:[&_svg]:text-foreground"
                >
                  {entry.icon}
                  {entry.name}
                  {connected.includes(entry.id) && (
                    <span className="ml-auto size-1.5 rounded-full bg-emerald-500">
                      <span className="sr-only">Connected</span>
                    </span>
                  )}
                </button>
              </li>
            </React.Fragment>
          ))}
          {found.length === 0 && <li className="p-6 text-center text-muted-foreground">No service matches.</li>}
        </ul>
      </div>
      <div className="flex flex-col items-center justify-center p-6 text-center">
        <div aria-hidden className="mb-5 flex items-center">
          <span className={tile}>{mark}</span>
          <span className={cn("relative flex w-16 items-center justify-center border-t-2 transition-colors duration-300", on ? "border-emerald-500" : "border-dashed border-foreground/15")}>
            {on && (
              <span className="absolute flex size-5 items-center justify-center rounded-full bg-emerald-600 text-white ring-3 ring-card transition-[scale] duration-300 ease-[cubic-bezier(0.2,1.5,0.4,1)] starting:scale-0 motion-reduce:transition-none">
                <Check className="size-3" strokeWidth={3} />
              </span>
            )}
          </span>
          <span className={tile}>{item.icon}</span>
        </div>
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">{item.name}</h3>
        <p className="mt-0.5 max-w-64 text-pretty text-muted-foreground">{item.summary}</p>
        <ul className="mt-4 space-y-1.5 text-left">
          {item.can.map((line) => (
            <li key={line} className="flex items-center gap-2">
              <Check aria-hidden className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              {line}
            </li>
          ))}
        </ul>
        <SwankButton className="mt-5" variant={on ? "outline" : "primary"} onClick={() => onToggle(item.id)}>
          {on ? "Disconnect" : `Connect ${item.name}`}
        </SwankButton>
      </div>
    </section>
  )
}
