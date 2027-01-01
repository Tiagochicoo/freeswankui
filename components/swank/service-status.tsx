"use client"

import * as React from "react"
import { Check, TriangleAlert, X } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { Disclosure } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type ServiceState = "up" | "slow" | "down" | "none"
export type ServiceDay = {
  /** "none" means nothing was measured. */ state: ServiceState
  /** Minutes of trouble that day. */ minutes?: number
  /** What happened, in a few words. */ note?: string
}
export type StatusService = {
  name: string
  /** What it does, in a few words. */ detail?: string
  /** One per day, oldest first. */ days: ServiceDay[]
  /** How it is doing right now. Taken from the last day when left out. */ now?: ServiceState
}
export type StatusIncident = {
  id: string
  title: string
  /** Left out while it is still going on. */ solved?: string
  updates: { time: string; stage: string; text: string }[]
}

export type ServiceStatusProps = {
  /** Each service, with one entry per day. Give them all the same number of days. */
  services: StatusService[]
  /** What went wrong, newest first. */
  incidents?: StatusIncident[]
  /** The last day shown. */
  today: Date
  /** When it was last checked, such as "a minute ago". */
  checked?: string
  className?: string
}

const words: Record<ServiceState, string> = { up: "Working", slow: "Slow", down: "Down", none: "No data" }
const fills: Record<ServiceState, string> = {
  up: "bg-emerald-500 dark:bg-emerald-500/85",
  slow: "bg-amber-400",
  down: "bg-red-500",
  none: "bg-foreground/12",
}
const stateTone = { up: "green", slow: "amber", down: "red", none: "gray" } as const

const length = (minutes: number) => (minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h${minutes % 60 ? ` ${minutes % 60} min` : ""}`)

/** The share of time it worked, over the days that were measured. */
function uptime(days: ServiceDay[]) {
  const measured = days.filter((day) => day.state !== "none")
  if (!measured.length) return "No data"
  const lost = measured.reduce((sum, day) => sum + (day.minutes ?? 0), 0)
  const share = 100 - (lost / (measured.length * 1440)) * 100
  // Never round a bad day away to a perfect score.
  return `${lost ? Math.min(99.99, share).toFixed(2) : "100"}%`
}

function History({ service, dayName }: { service: StatusService; dayName: (i: number) => string }) {
  const last = service.days.length - 1
  const strip = React.useRef<HTMLDivElement>(null)
  const [at, setAt] = React.useState<number>()
  const day = at === undefined ? undefined : service.days[at]
  const tell = (i: number) => {
    const one = service.days[i]
    return one.state === "up" || one.state === "none"
      ? words[one.state]
      : `${one.note ?? words[one.state]}${one.minutes ? `, ${length(one.minutes)}` : ""}`
  }
  const first = () => [...strip.current!.children].findIndex((bar) => (bar as HTMLElement).offsetWidth > 0)
  const point = (event: React.PointerEvent) => {
    const from = first()
    const box = strip.current!.getBoundingClientRect()
    const place = Math.floor(((event.clientX - box.left) / box.width) * (last + 1 - from))
    setAt(Math.min(last, Math.max(from, from + place)))
  }
  return (
    <div>
      <div
        ref={strip}
        role="slider"
        tabIndex={0}
        aria-label={`${service.name}, day by day`}
        aria-valuemin={0}
        aria-valuemax={last}
        aria-valuenow={at ?? last}
        aria-valuetext={`${dayName(at ?? last)}: ${tell(at ?? last)}`}
        onPointerMove={point}
        onPointerDown={point}
        onPointerLeave={(event) => event.pointerType === "mouse" && setAt(undefined)}
        onFocus={(event) => event.target.matches(":focus-visible") && setAt(at ?? last)}
        onBlur={() => setAt(undefined)}
        onKeyDown={(event) => {
          const from = first()
          const now = at ?? last
          const next = {
            ArrowLeft: now - 1,
            ArrowDown: now - 1,
            ArrowRight: now + 1,
            ArrowUp: now + 1,
            PageUp: now + 7,
            PageDown: now - 7,
            Home: from,
            End: last,
          }[event.key]
          if (next === undefined) return
          event.preventDefault()
          setAt(Math.min(last, Math.max(from, next)))
        }}
        className="flex h-8 touch-pan-y items-center gap-[2px] rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-card @2xl:gap-[3px]"
      >
        {service.days.map((one, i) => (
          <span
            key={i}
            className={cn(
              "h-full min-w-0 flex-1 rounded-[2px] transition-[scale,opacity] duration-150 motion-reduce:transition-none",
              i <= last - 30 && "hidden @md:block",
              i <= last - 60 && "@md:hidden @2xl:block",
              fills[one.state],
              at !== undefined && (i === at ? "scale-y-118" : "opacity-45")
            )}
          />
        ))}
      </div>
      <p aria-hidden className="mt-1.5 flex h-4 items-center justify-between gap-3 text-xs text-muted-foreground tabular-nums">
        {day ? (
          <>
            <span className="font-medium text-foreground">{dayName(at!)}</span>
            <span className="flex min-w-0 items-center gap-1.5">
              <span className={cn("size-1.5 shrink-0 rounded-full", fills[day.state])} />
              <span className="truncate">{tell(at!)}</span>
            </span>
          </>
        ) : (
          <>
            <span>
              <span className="@md:hidden">{Math.min(30, last + 1)}</span>
              <span className="hidden @md:inline @2xl:hidden">{Math.min(60, last + 1)}</span>
              <span className="hidden @2xl:inline">{last + 1}</span> days ago
            </span>
            <span>Today</span>
          </>
        )}
      </p>
    </div>
  )
}

export function ServiceStatus({ services, incidents = [], today, checked, className }: ServiceStatusProps) {
  const now = (service: StatusService) => service.now ?? service.days.at(-1)?.state ?? "none"
  const bad = services.filter((service) => now(service) === "down")
  const slow = services.filter((service) => now(service) === "slow")
  const worst: ServiceState = bad.length ? "down" : slow.length ? "slow" : "up"
  const troubled = bad.length ? bad : slow
  const names = troubled.length > 2 ? `${troubled.length} services` : troubled.map((service) => service.name).join(" and ")
  const Icon = worst === "up" ? Check : worst === "slow" ? TriangleAlert : X
  const dayName = (service: StatusService) => (i: number) => {
    const back = service.days.length - 1 - i
    const date = new Date(today)
    date.setDate(date.getDate() - back)
    return back === 0 ? "Today" : back === 1 ? "Yesterday" : date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "long" })
  }
  return (
    <div className={cn("@container w-full space-y-4 text-[13px]", className)}>
      <div
        role="status"
        className={cn(
          "flex items-center gap-3.5 rounded-2xl p-4 ring-1 @md:p-5",
          worst === "up" && "bg-emerald-500/10 ring-emerald-600/25 dark:ring-emerald-400/20",
          worst === "slow" && "bg-amber-400/15 ring-amber-500/35 dark:ring-amber-400/25",
          worst === "down" && "bg-red-500/10 ring-red-500/30 dark:ring-red-400/25"
        )}
      >
        <span className="relative flex size-10 shrink-0 items-center justify-center">
          <span
            aria-hidden
            className={cn("absolute inset-0 animate-ping rounded-full opacity-20 [animation-duration:2.6s] motion-reduce:hidden", fills[worst])}
          />
          <span
            className={cn(
              "relative flex size-10 items-center justify-center rounded-full shadow-[inset_0_1px_0_rgb(255_255_255/0.35)]",
              worst === "up" ? "bg-emerald-600 text-white" : worst === "slow" ? "bg-amber-400 text-amber-950" : "bg-red-600 text-white"
            )}
          >
            <Icon aria-hidden strokeWidth={2.5} className="size-5" />
          </span>
        </span>
        <div className="min-w-0">
          <h3 className="text-base leading-5.5 font-semibold tracking-[-0.015em] text-balance @md:text-lg">
            {worst === "up" ? "Everything is working" : `${names}: ${worst} right now`}
          </h3>
          {checked && <p className="mt-0.5 text-muted-foreground">Checked {checked}</p>}
        </div>
      </div>

      <ul className="divide-y divide-border/70 rounded-2xl bg-card px-4 shadow-xs ring-1 ring-border/70 @md:px-5">
        {services.map((service) => (
          <li key={service.name} className="py-4">
            <div className="mb-2.5 flex items-center gap-2.5">
              <div className="min-w-0 flex-1 @md:flex @md:items-baseline @md:gap-2">
                <h4 className="text-sm font-semibold tracking-[-0.01em]">{service.name}</h4>
                {service.detail && <p className="truncate text-muted-foreground">{service.detail}</p>}
              </div>
              <span className="shrink-0 font-medium text-muted-foreground tabular-nums">{uptime(service.days)}</span>
              <Badge tone={stateTone[now(service)]}>{words[now(service)]}</Badge>
            </div>
            <History service={service} dayName={dayName(service)} />
          </li>
        ))}
      </ul>

      {incidents.length > 0 && (
        <section aria-label="What happened" className="rounded-2xl bg-card px-4 py-2 shadow-xs ring-1 ring-border/70 @md:px-5">
          {incidents.map((incident) => (
            <Disclosure
              key={incident.id}
              defaultOpen={!incident.solved}
              className="border-b border-border/70 py-1.5 last:border-0"
              title={<span className="font-medium">{incident.title}</span>}
              aside={
                incident.solved ? (
                  `Solved ${incident.solved}`
                ) : (
                  <Badge tone="amber" dot="live">
                    Ongoing
                  </Badge>
                )
              }
            >
              <ol className="pt-1.5 pb-2 pl-[5px]">
                {incident.updates.map((update, i) => (
                  <li key={i} className="relative pb-3.5 pl-5 last:pb-1">
                    {i < incident.updates.length - 1 && <span aria-hidden className="absolute top-3 -bottom-1 left-[3px] w-px bg-border" />}
                    <span
                      aria-hidden
                      className={cn("absolute top-1.5 left-0 size-[7px] rounded-full", i === 0 && !incident.solved ? fills.slow : "bg-foreground/30")}
                    />
                    <p>
                      <span className="font-medium">{update.stage}</span>{" "}
                      <span className="ml-1 text-xs text-muted-foreground tabular-nums">{update.time}</span>
                    </p>
                    <p className="mt-0.5 text-pretty text-muted-foreground">{update.text}</p>
                  </li>
                ))}
              </ol>
            </Disclosure>
          ))}
        </section>
      )}
    </div>
  )
}
