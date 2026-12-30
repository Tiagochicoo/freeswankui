"use client"

import * as React from "react"
import { Fingerprint, LogIn, MapPin, ShieldCheck, Workflow } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type TrailPlace = {
  id: string
  label: string
  detail?: string
  kind: "source" | "step" | "guard" | "end"
  column: number
  row: number
  /** The data arrived here uncleaned. */ exposed?: boolean
}

export function DataTrail({
  data,
  places,
  links,
  className,
}: {
  /** What is followed, such as an email address. */ data: string
  places: TrailPlace[]
  links: [string, string][]
  className?: string
}) {
  const [picked, setPicked] = React.useState<string>()
  const leaks = places.filter((place) => place.kind === "end" && place.exposed)
  const before = (id: string): string[] => [id, ...links.filter(([, to]) => to === id).flatMap(([from]) => before(from))]
  const path = picked ? before(picked) : undefined
  const icon = { source: <LogIn />, step: <Workflow />, guard: <ShieldCheck />, end: <MapPin /> }
  const find = (id: string) => places.find((place) => place.id === id)!
  // On a phone the path reads as a tree: each place sits under the one it came from.
  const order: { place: TrailPlace; depth: number }[] = []
  const walk = (place: TrailPlace, depth: number) => {
    if (order.some((item) => item.place === place)) return
    order.push({ place, depth })
    links.filter(([from]) => from === place.id).forEach(([, to]) => walk(find(to), depth + 1))
  }
  places.filter((place) => !links.some(([, to]) => to === place.id)).forEach((place) => walk(place, 0))
  const deepest = Math.max(...order.map((item) => item.depth))
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Fingerprint aria-hidden className="size-4 text-muted-foreground" />
        <span className="font-semibold">{data}</span>
        <Badge tone={leaks.length ? "red" : "green"} className="ml-auto">
          {leaks.length ? `Reaches ${leaks.map((leak) => leak.label.toLowerCase()).join(" and ")} uncleaned` : "Never leaves uncleaned"}
        </Badge>
      </div>
      <FlowCanvas
        label={`Path of ${data}`}
        className="w-full"
        width={Math.max(...places.map((place) => place.column)) * 215 + 168}
        height={Math.max(...places.map((place) => place.row)) * 72 + 60}
        compact={{
          width: 300,
          height: order.length * 62 - 2,
          axis: "rail",
          at: Object.fromEntries(
            order.map(({ place, depth }, i) => {
              const x = 4 + depth * Math.min(36, 110 / (deepest || 1))
              return [place.id, { x, y: i * 62 + 4, width: 296 - x }]
            })
          ),
        }}
        nodes={places.map((place) => ({ id: place.id, x: place.column * 215 + 4, y: place.row * 72 + 4, width: 160, height: 52, place }))}
        edges={links.map(([from, to]) => {
          const hot = find(from).exposed
          const lit = !path || (path.includes(from) && path.includes(to))
          return { from, to, tone: !lit ? ("gray" as const) : hot ? ("red" as const) : ("green" as const), dashed: !lit, live: lit && hot }
        })}
        renderNode={({ place }) => (
          <button
            type="button"
            aria-pressed={picked === place.id}
            onClick={() => setPicked(picked === place.id ? undefined : place.id)}
            className={cn(
              "flex h-13 w-full items-center gap-2.5 rounded-xl bg-card px-3 text-left shadow-xs ring-1 ring-border/70 transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",
              place.kind === "end" && place.exposed && "ring-2 ring-red-500",
              place.kind === "guard" && "ring-2 ring-emerald-600 dark:ring-emerald-500",
              path && !path.includes(place.id) && "opacity-35"
            )}
          >
            <span
              className={cn(
                "shrink-0",
                place.kind === "guard"
                  ? "text-emerald-600 dark:text-emerald-400"
                  : place.exposed
                    ? "text-red-600 dark:text-red-400"
                    : "text-muted-foreground"
              )}
            >
              {icon[place.kind]}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-medium">{place.label}</span>
              {place.detail && <span className="block truncate text-xs text-muted-foreground">{place.detail}</span>}
            </span>
          </button>
        )}
      />
    </div>
  )
}
