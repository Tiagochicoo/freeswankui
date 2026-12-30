import { Split } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankAvatar } from "@/components/swank/avatar"
import { FlowCanvas } from "@/components/swank/flow-canvas"
import { cn } from "@/lib/utils"

export type RouteTarget = { id: string; name: string; job: string; /** 0 to 1 for the current request. */ sure: number; person?: boolean }

export function RequestSorter({
  request,
  targets,
  threshold = 0.6,
  className,
}: {
  request: string
  targets: RouteTarget[]
  /** Below this, a person takes it. */ threshold?: number
  className?: string
}) {
  const best = targets.filter((target) => !target.person).toSorted((a, b) => b.sure - a.sure)[0]
  const chosen = best.sure >= threshold ? best : (targets.find((target) => target.person) ?? best)
  const height = targets.length * 64
  return (
    <FlowCanvas
      label="Router"
      className={cn("w-full text-[13px]", className)}
      width={760}
      height={height}
      nodes={[
        {
          id: "ask",
          x: 0,
          y: height / 2 - 32,
          width: 240,
          height: 64,
          body: (
            <div
              key={request}
              className="flex h-16 items-center rounded-xl rounded-br-sm bg-muted px-4 leading-5 transition-opacity duration-400 starting:opacity-0"
            >
              {request}
            </div>
          ),
        },
        {
          id: "router",
          x: 320,
          y: height / 2 - 24,
          width: 48,
          height: 48,
          body: (
            <span className="flex size-12 items-center justify-center rounded-full bg-foreground text-background">
              <Split aria-label="Router" className="size-5" />
            </span>
          ),
        },
        ...targets.map((target, i) => ({
          id: target.id,
          x: 480,
          y: i * 64 + 6,
          width: 280,
          height: 52,
          body: (
            <div
              className={cn(
                "flex h-13 items-center gap-3 rounded-xl bg-card px-3 shadow-xs ring-1 ring-border/70 transition-[opacity,box-shadow]",
                chosen.id === target.id ? "ring-2 ring-brand-500" : "opacity-70"
              )}
            >
              {target.person ? (
                <SwankAvatar name={target.name} className="size-7" />
              ) : (
                <AgentMark tile name={target.name} working={chosen.id === target.id} />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium">{target.name}</p>
                <p className="truncate text-xs text-muted-foreground">{target.job}</p>
              </div>
              {!target.person && <span className="text-xs tabular-nums">{Math.round(target.sure * 100)}%</span>}
            </div>
          ),
        })),
      ]}
      compact={{
        width: 330,
        height: 156 + targets.length * 62 - 10,
        axis: "rail",
        at: Object.fromEntries([
          ["ask", { x: 0, y: 0 }],
          ["router", { x: 4, y: 88 }],
          ...targets.map((target, i) => [target.id, { x: 52, y: 156 + i * 62, width: 278 }]),
        ]),
      }}
      edges={[
        { from: "ask", to: "router", tone: "blue", live: true },
        ...targets.map((target) => ({
          from: "router",
          to: target.id,
          tone: chosen.id === target.id ? ("blue" as const) : ("gray" as const),
          live: chosen.id === target.id,
          dashed: chosen.id !== target.id,
        })),
      ]}
      renderNode={(node) => node.body}
    />
  )
}
