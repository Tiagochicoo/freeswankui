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
      {status === "running" && <LoaderCircle className="size-4.5 animate-spin text-brand-600 motion-reduce:animate-none dark:text-brand-400" />}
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
        "relative flex w-full flex-col rounded-2xl bg-card text-left text-[13px] text-card-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_1px_2px_rgb(0_0_0/0.06),0_6px_16px_-8px_rgb(0_0_0/0.16)] ring-1 ring-border outline-2 outline-offset-6 outline-transparent transition-[box-shadow,opacity,outline-color,outline-offset] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none",
        status === "running" && "shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_0_0_4px_--alpha(var(--brand-500)/12%),0_6px_16px_-8px_rgb(0_0_0/0.16)] ring-brand-500/60",
        status === "error" && "ring-red-500/60",
        selected && "outline-offset-0 outline-brand-500",
        // A dashed edge drawn just inside, so the card keeps its size.
        skipped && "bg-card/60 shadow-none ring-0 not-data-selected:outline-1 not-data-selected:-outline-offset-1 not-data-selected:outline-foreground/25 not-data-selected:outline-dashed",
        className
      )}
      data-selected={selected || undefined}
      {...props}
    >
      <div className={cn("flex items-center gap-2.5 p-3", skipped && "opacity-60")}>
        {icon && (
          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg shadow-[inset_0_0_0_1px_color-mix(in_oklab,currentColor_14%,transparent),inset_0_1px_0_rgb(255_255_255/0.35)] dark:shadow-[inset_0_0_0_1px_color-mix(in_oklab,currentColor_14%,transparent)] [&_svg]:size-4", tones[tone].soft)}>{icon}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block truncate leading-4.5 font-medium tracking-[-0.01em]">{title}</span>
          {subtitle && <span className="block truncate text-xs leading-4 text-muted-foreground">{subtitle}</span>}
        </span>
        {skipped ? <span className="text-xs text-muted-foreground">Skipped</span> : status && <NodeStatusMark status={status} />}
      </div>
      {rows && rows.length > 0 && (
        <dl className="mx-3 mb-3 space-y-1.5 rounded-lg bg-muted/60 px-2.5 py-2 text-xs ring-1 ring-foreground/4 ring-inset">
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
