import { AgentMark } from "@/components/swank/agent-mark"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type TripProgressProps = {
  agent: string
  from: { name: string; detail: string }
  to: { name: string; detail: string }
  /** 0 to 1 */ progress: number
  left: string
  status?: string
  className?: string
}

export function TripProgress({ agent, from, to, progress, left, status = "On the way", className }: TripProgressProps) {
  const done = progress >= 1
  return (
    <div className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold tracking-[-0.02em]">{from.name}</p>
          <p className="truncate text-muted-foreground">{from.detail}</p>
        </div>
        <Badge appearance="outline" tone={done ? "green" : "blue"} dot={!done ? "live" : true} className="mt-1">
          {done ? "Delivered" : status}
        </Badge>
        <div className="min-w-0 text-right">
          <p className="truncate text-lg font-semibold tracking-[-0.02em]">{to.name}</p>
          <p className="truncate text-muted-foreground">{to.detail}</p>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label={`${agent}, ${left}`}
        aria-valuenow={Math.round(Math.min(1, progress) * 100)}
        className="relative mt-7 mb-1 h-1.5 rounded-full bg-foreground/10"
      >
        <div
          className="h-full rounded-full bg-brand-600 transition-[width] duration-700 ease-linear dark:bg-brand-500"
          style={{ width: `calc(16px + ${Math.min(1, progress)} * (100% - 32px))` }}
        />
        <span
          className="absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-xl bg-card shadow-[0_1px_2px_rgb(0_0_0/0.10),0_6px_14px_-4px_rgb(0_0_0/0.22)] ring-1 ring-border transition-[left] duration-700 ease-linear"
          style={{ left: `calc(${Math.min(1, progress)} * (100% - 36px))` }}
        >
          <AgentMark name={agent} working={!done} className="size-5" />
        </span>
      </div>
      <p className="mt-5 flex justify-between text-muted-foreground">
        <span>{agent}</span>
        <span className="tabular-nums">{done ? "Just now" : left}</span>
      </p>
    </div>
  )
}
