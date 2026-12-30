import * as React from "react"
import { Circle } from "lucide-react"

import { type Tone } from "@/components/swank/badge"
import { FlowBox, FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type AgentState = { id: string; label: string; x: number; y: number; icon?: React.ReactNode; tone?: Tone }
export type StateChange = { from: string; to: string; label?: string; count: number }

export function AgentStateMachine({
  states,
  changes,
  current,
  className,
}: {
  states: AgentState[]
  changes: StateChange[]
  current: string
  className?: string
}) {
  const loops = changes.filter((change) => change.from === change.to)
  const most = Math.max(...changes.map((change) => change.count))
  // On a phone the columns become rows, and the flow runs down.
  const columns = [...new Set(states.map((state) => state.x))].toSorted((a, b) => a - b)
  const [low, high] = [Math.min(...states.map((state) => state.y)), Math.max(...states.map((state) => state.y))]
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <FlowCanvas
        label="States"
        className="w-full"
        width={Math.max(...states.map((state) => state.x)) + 158}
        height={Math.max(...states.map((state) => state.y)) + 64}
        nodes={states.map((state) => ({ ...state, x: state.x + 4, y: state.y + 4, width: 150 }))}
        compact={{
          width: 298,
          height: columns.length * 104 - 48,
          at: Object.fromEntries(
            states.map((state) => [state.id, { x: high === low ? 85 : ((state.y - low) / (high - low)) * 170, y: columns.indexOf(state.x) * 104, width: 128 }])
          ),
        }}
        edges={changes
          .filter((change) => change.from !== change.to)
          .map((change) => ({
            from: change.from,
            to: change.to,
            label: `${change.label ? `${change.label} ` : ""}${change.count}`,
            tone: change.count > most * 0.5 ? ("blue" as const) : ("gray" as const),
            dashed: change.count < most * 0.15,
          }))}
        renderNode={(state) => {
          const loop = loops.find((item) => item.from === state.id)
          return (
            <FlowBox
              icon={state.icon ?? <Circle />}
              title={state.label}
              detail={loop ? `${loop.count} retries` : undefined}
              tone={state.tone ?? "gray"}
              active={state.id === current}
              className={cn(state.id === current && "shadow-[0_0_24px] shadow-blue-500/30")}
            />
          )
        }}
      />
    </div>
  )
}
