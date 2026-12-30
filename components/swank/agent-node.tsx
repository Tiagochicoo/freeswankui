"use client"

import * as React from "react"
import { Pencil } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type AgentNodeProps = {
  icon: React.ReactNode
  name: string
  handle?: string
  /** What it is doing now, such as "Step 2 of 6". */
  status: string
  running?: boolean
  description: string
  stats: { label: string; value: string }[]
  onEdit?: () => void
  className?: string
}

export function AgentNode({ icon, name, handle, status, running, description, stats, onEdit, className }: AgentNodeProps) {
  return (
    <article
      aria-label={name}
      className={cn(
        "w-full rounded-2xl bg-card p-3 text-xs shadow-md ring-1 ring-border transition-shadow duration-300 motion-reduce:transition-none",
        running && "shadow-[0_0_0_4px_--alpha(var(--color-blue-500)/15%)] ring-blue-500/70",
        className
      )}
    >
      <div className="flex items-start gap-2.5">
        <span aria-hidden className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl [&_svg]:size-4.5", tones.blue.soft)}>
          {icon}
        </span>
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="truncate text-[13px] leading-4 font-semibold">{name}</h3>
          {handle && <p className="truncate leading-4 text-muted-foreground">{handle}</p>}
        </div>
        {onEdit && (
          <SwankButton variant="ghost" size="icon-sm" className="-mt-0.5 -mr-1 size-7" aria-label={`Edit ${name}`} onClick={onEdit}>
            <Pencil />
          </SwankButton>
        )}
      </div>
      <p role="status" className="mt-2.5 flex items-center gap-1.5 font-medium">
        <span aria-hidden className="relative flex size-2">
          {running && <span className="absolute inset-0 animate-ping rounded-full bg-blue-500/60 motion-reduce:hidden" />}
          <span className={cn("relative size-2 rounded-full", running ? "bg-blue-500" : "bg-muted-foreground/40")} />
        </span>
        {status}
      </p>
      <p className="mt-1.5 line-clamp-3 leading-[1.125rem] text-muted-foreground">{description}</p>
      <dl className="mt-3 flex divide-x divide-border/70 rounded-xl bg-muted/60 py-2">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 flex-1 px-2.5">
            <dt className="truncate text-[11px] text-muted-foreground">{stat.label}</dt>
            <dd className="truncate font-medium tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
