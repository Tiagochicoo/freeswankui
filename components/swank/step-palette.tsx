"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { cn } from "@/lib/utils"

export type PaletteStep = { id: string; label: string; icon: React.ReactNode; /** Shown as a tooltip and searched too. */ hint?: string }
export type StepPaletteProps = {
  title?: string
  groups: { label: string; steps: PaletteStep[] }[]
  onAdd: (step: PaletteStep) => void
  className?: string
}
/** Read this from `event.dataTransfer` where the tile is dropped. It holds the step's id. */
export const stepDataType = "application/x-step"

export function StepPalette({ title = "Steps", groups, onAdd, className }: StepPaletteProps) {
  const [query, setQuery] = React.useState("")
  const word = query.trim().toLowerCase()
  const shown = groups
    .map((group) => ({
      ...group,
      steps: group.steps.filter((step) => `${step.label} ${step.hint ?? ""} ${group.label}`.toLowerCase().includes(word)),
    }))
    .filter((group) => group.steps.length)
  return (
    <section aria-label={title} className={cn("flex w-full flex-col gap-4 text-[13px]", className)}>
      <div className="space-y-2.5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-medium">{title}</h3>
          <span className="text-xs text-muted-foreground">Click, or drag it in</span>
        </div>
        <label className="flex h-9 items-center gap-2 rounded-xl bg-muted/60 px-3 focus-within:ring-2 focus-within:ring-ring">
          <Search aria-hidden className="size-3.5 text-muted-foreground" />
          <input
            aria-label={`Find in ${title.toLowerCase()}`}
            placeholder="Find"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
          />
        </label>
      </div>
      {shown.map((group) => (
        <div key={group.label}>
          <h4 className="mb-2 text-xs text-muted-foreground">{group.label}</h4>
          <ul className="grid grid-cols-2 gap-1.5">
            {group.steps.map((step) => (
              <li key={step.id}>
                <button
                  type="button"
                  draggable
                  title={step.hint}
                  onClick={() => onAdd(step)}
                  onDragStart={(event) => {
                    event.dataTransfer.setData(stepDataType, step.id)
                    event.dataTransfer.effectAllowed = "copy"
                  }}
                  className="flex h-9 w-full cursor-grab items-center gap-2 rounded-xl bg-card px-1.5 text-left shadow-xs ring-1 ring-border/80 outline-none transition-[background-color,scale] hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] motion-reduce:transition-none"
                >
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-muted [&_svg]:size-3.5">
                    {step.icon}
                  </span>
                  <span className="truncate">{step.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {!shown.length && (
        <p role="status" className="py-6 text-center text-muted-foreground">
          Nothing called “{query.trim()}”
        </p>
      )}
    </section>
  )
}
