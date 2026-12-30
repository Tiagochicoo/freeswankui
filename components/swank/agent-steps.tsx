"use client"

import * as React from "react"
import { Check, ChevronDown, LoaderCircle } from "lucide-react"

import { cn } from "@/lib/utils"

export type AgentStep = { label: string; detail?: string; sources?: string[] }

export type AgentStepsProps = {
  steps: AgentStep[]
  /** Steps finished so far. The next one shows as running. */
  completed?: number
  /** Heading once every step is done, such as "Worked for 12s". */
  summary: string
  className?: string
}

/** An agent's work log. It opens while the agent works and can be folded once it is done. */
export function AgentSteps({ steps, completed = steps.length, summary, className }: AgentStepsProps) {
  const done = completed >= steps.length
  const [folded, setFolded] = React.useState(false)
  const shown = steps.slice(0, completed + 1)
  return (
    <div className={cn("text-[13px]", className)}>
      <button
        type="button"
        aria-expanded={!folded}
        onClick={() => setFolded(!folded)}
        className="-mx-1 inline-flex items-center gap-1.5 rounded px-1 text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span role="status">{done ? summary : "Working..."}</span>
        <ChevronDown aria-hidden className={cn("size-3.5 transition-[rotate]", folded && "-rotate-90")} />
      </button>
      {!folded && (
        <ol className="mt-3">
          {shown.map((step, i) => (
            <li key={step.label} className="relative flex gap-3 pb-3.5 last:pb-0">
              {i < shown.length - 1 && <span aria-hidden className="absolute top-5 bottom-0 left-2 w-px bg-border" />}
              <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center">
                {i < completed ? (
                  <span className="flex size-4 items-center justify-center rounded-full bg-emerald-600 text-white">
                    <Check aria-hidden className="size-2.5" strokeWidth={3} />
                  </span>
                ) : (
                  <LoaderCircle aria-hidden className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none" />
                )}
              </span>
              <div className="min-w-0">
                <div className="font-medium">{step.label}</div>
                {step.detail && <div className="text-muted-foreground">{step.detail}</div>}
                {step.sources && (
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {step.sources.map((source) => (
                      <li key={source} className="rounded-md bg-muted px-1.5 py-0.5 text-xs text-muted-foreground">
                        {source}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
