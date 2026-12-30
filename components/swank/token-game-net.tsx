"use client"

import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type NetPlace = { id: string; label: string; x: number; y: number }
export type NetStep = { id: string; label: string; x: number; y: number; takes: string[]; gives: string[] }

export function TokenGameNet({
  places,
  steps,
  tokens,
  onTokensChange,
  className,
}: {
  places: NetPlace[]
  steps: NetStep[]
  tokens: Record<string, number>
  onTokensChange: (tokens: Record<string, number>) => void
  className?: string
}) {
  const ready = (step: NetStep) => step.takes.every((id) => (tokens[id] ?? 0) > 0)
  const fire = (step: NetStep) => {
    const next = { ...tokens }
    step.takes.forEach((id) => (next[id] = (next[id] ?? 0) - 1))
    step.gives.forEach((id) => (next[id] = (next[id] ?? 0) + 1))
    onTokensChange(next)
  }
  const all = [...places, ...steps]
  const nodes = [
    ...places.map((place) => ({ ...place, width: 64, height: 64, step: undefined })),
    ...steps.map((step) => ({ ...step, x: step.x, y: step.y + 12, width: 92, height: 40, step })),
  ]
  return (
    <FlowCanvas
      label="Petri net"
      className={cn("w-full text-[13px]", className)}
      width={Math.max(...all.map((node) => node.x)) + 96}
      height={Math.max(...all.map((node) => node.y)) + 92}
      nodes={nodes}
      edges={steps.flatMap((step) => [
        ...step.takes.map((id) => ({ from: id, to: step.id, tone: ready(step) ? ("blue" as const) : ("gray" as const) })),
        ...step.gives.map((id) => ({ from: step.id, to: id, tone: "gray" as const })),
      ])}
      renderNode={(node) => {
        const step = node.step
        return step ? (
          <button
            type="button"
            disabled={!ready(step)}
            onClick={() => fire(step)}
            className="flex h-10 w-full items-center justify-center rounded-lg bg-blue-600 px-2 font-medium text-white shadow-sm transition-[background-color,scale] outline-none hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-96 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none dark:bg-blue-500 dark:disabled:bg-muted"
          >
            {step.label}
          </button>
        ) : (
          <div
            className="relative flex size-16 flex-wrap items-center justify-center gap-1 rounded-full bg-card p-3 ring-2 ring-border"
            role="img"
            aria-label={`${node.label}: ${tokens[node.id] ?? 0}`}
          >
            {(tokens[node.id] ?? 0) > 4 ? (
              <span className="font-semibold tabular-nums">{tokens[node.id]}</span>
            ) : (
              Array.from({ length: tokens[node.id] ?? 0 }, (_, i) => (
                <span key={i} className="size-2.5 rounded-full bg-foreground transition-[scale] duration-300 starting:scale-0" />
              ))
            )}
            <span className="absolute top-full mt-1.5 text-xs whitespace-nowrap text-muted-foreground">{node.label}</span>
          </div>
        )
      }}
    />
  )
}
