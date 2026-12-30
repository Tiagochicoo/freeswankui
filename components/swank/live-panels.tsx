"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { Collapse } from "@/components/swank/collapse"
import { cn } from "@/lib/utils"

export type StackView = { id: string; title: string; value: string; icon: React.ReactNode; tone?: Tone; view: React.ReactNode }

export function LivePanels({ views, className }: { views: StackView[]; className?: string }) {
  const [open, setOpen] = React.useState<string | undefined>(views[0]?.id)
  return (
    <ul className={cn("w-full space-y-2 text-[13px]", className)}>
      {views.map((item) => (
        <li key={item.id} className="overflow-hidden rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
          <button
            type="button"
            aria-expanded={open === item.id}
            onClick={() => setOpen(open === item.id ? undefined : item.id)}
            className="flex h-12 w-full items-center gap-3 px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          >
            <span className={cn("flex size-7 items-center justify-center rounded-lg [&_svg]:size-4", tones[item.tone ?? "gray"].soft)}>
              {item.icon}
            </span>
            <span className="font-medium">{item.title}</span>
            <span className="ml-auto text-muted-foreground tabular-nums">{item.value}</span>
            <ChevronDown aria-hidden className={cn("size-3.5 text-muted-foreground transition-[rotate]", open === item.id && "rotate-180")} />
          </button>
          <Collapse open={open === item.id}>
            <div className="px-4 pt-1 pb-4">{item.view}</div>
          </Collapse>
        </li>
      ))}
    </ul>
  )
}
