import * as React from "react"
import { Check, LoaderCircle, Pause, X } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type NodeStatus = "idle" | "waiting" | "running" | "done" | "error"

export type NodeCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: string
  subtitle?: React.ReactNode
  tone?: Tone
  status?: NodeStatus
  /** Settings or results, one per line. */
  rows?: { label: string; value: React.ReactNode }[]
  /** One line at the bottom, such as the time it took. */
  footer?: { label: string; value: React.ReactNode }
  selected?: boolean
  /** Fades the card for a step that did not run. */
  skipped?: boolean
}

const statusText: Record<NodeStatus, string> = { idle: "Not run yet", waiting: "Waiting", running: "Running", done: "Done", error: "Failed" }

export function NodeStatusMark({ status }: { status: NodeStatus }) {
  const shape = "flex size-4.5 shrink-0 items-center justify-center rounded-full [&_svg]:size-3"
  return (
    <span role="img" aria-label={statusText[status]} title={statusText[status]} className="flex shrink-0">
      {status === "idle" && <span className={cn(shape, "ring-1 ring-foreground/20 ring-inset")} />}
      {status === "waiting" && (
        <span className={cn(shape, tones.amber.soft)}>
          <Pause />
        </span>
      )}
      {status === "running" && <LoaderCircle className="size-4.5 animate-spin text-blue-600 motion-reduce:animate-none dark:text-blue-400" />}
      {status === "done" && (
        <span className={cn(shape, tones.green.soft)}>
          <Check strokeWidth={2.5} />
        </span>
      )}
      {status === "error" && (
        <span className={cn(shape, tones.red.soft)}>
          <X strokeWidth={2.5} />
        </span>
      )}
    </span>
  )
}

export function NodeCard({
  icon,
  title,
  subtitle,
  tone = "gray",
  status,
  rows,
  footer,
  selected,
  skipped,
  className,
  children,
  ...props
}: NodeCardProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col rounded-2xl bg-card text-left text-[13px] text-card-foreground shadow-sm ring-1 ring-border transition-[box-shadow,opacity] duration-200 motion-reduce:transition-none",
        status === "running" && "ring-blue-500/50",
        status === "error" && "ring-red-500/60",
        selected && "ring-2 ring-blue-500",
        skipped && "border-dashed opacity-50 shadow-none",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2.5 p-3">
        {icon && (
          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-[10px] [&_svg]:size-4", tones[tone].soft)}>{icon}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate leading-4.5 font-medium">{title}</span>
          {subtitle && <span className="block truncate text-xs leading-4 text-muted-foreground">{subtitle}</span>}
        </span>
        {skipped ? <span className="text-xs text-muted-foreground">Skipped</span> : status && <NodeStatusMark status={status} />}
      </div>
      {rows && rows.length > 0 && (
        <dl className="mx-3 mb-3 space-y-1.5 rounded-lg bg-muted/60 px-2.5 py-2 text-xs">
          {rows.map((row) => (
            <div key={row.label} className="flex items-center justify-between gap-3">
              <dt className="shrink-0 text-muted-foreground">{row.label}</dt>
              <dd className="min-w-0 truncate font-medium">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {children && <div className="px-3 pb-3">{children}</div>}
      {footer && (
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 px-3 py-2 text-xs">
          <span className="text-muted-foreground">{footer.label}</span>
          <span className="truncate tabular-nums">{footer.value}</span>
        </div>
      )}
    </div>
  )
}
