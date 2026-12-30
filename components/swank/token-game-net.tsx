"use client"

import { FlowCanvas } from "@/components/swank/flow-canvas"
import { useWidth } from "@/components/swank/time-lanes"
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
  const [box, room] = useWidth<HTMLDivElement>()
  const all = [...places, ...steps]
  const nodes = [
    ...places.map((place) => ({ ...place, width: 64, height: 64, step: undefined })),
    ...steps.map((step) => ({ ...step, x: step.x, y: step.y + 12, width: 92, height: 40, step })),
  ]
  const [wide, high] = [Math.max(...all.map((node) => node.x)) + 96, Math.max(...all.map((node) => node.y)) + 92]
  // Turned on its side for phones, with the names beside the circles.
  const down = room > 0 && room < wide * 0.72
  const across = Math.max(...all.map((node) => node.y)) || 1
  const turned = Object.fromEntries(
    nodes.map((node) => [
      node.id,
      { x: 60 + ((node.step ? node.y - 12 : node.y) / across) * 150 - node.width / 2, y: node.x * 0.62 + (node.step ? 2 : 4), height: node.height },
    ])
  )
  return (
    <div ref={box} className={cn("w-full text-[13px]", className)}>
    <FlowCanvas
      label="Petri net"
      width={wide}
      height={high}
      compact={{
        width: 320,
        height: Math.max(...all.map((node) => node.x)) * 0.62 + 72,
        // Boxes beside each other are joined from the side.
        axis: ({ from, to }) => (turned[from].y < turned[to].y + turned[to].height && turned[to].y < turned[from].y + turned[from].height ? "x" : "y"),
        at: turned,
      }}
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
            className="flex h-10 w-full items-center justify-center rounded-lg bg-brand-600 px-2 font-medium text-white shadow-sm transition-[background-color,scale] outline-none hover:bg-brand-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-96 disabled:bg-muted disabled:text-muted-foreground disabled:shadow-none dark:bg-brand-500 dark:disabled:bg-muted"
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
            <span className={cn("absolute text-xs whitespace-nowrap text-muted-foreground", down ? "left-full ml-2.5" : "top-full mt-1.5")}>{node.label}</span>
          </div>
        )
      }}
    />
    </div>
  )
}
