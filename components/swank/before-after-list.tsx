import { Sparkline } from "@/components/swank/sparkline"
import { cn } from "@/lib/utils"

export type ChangeRow = {
  label: string
  value: string
  /** Percent change. */ change: number
  trend: number[]
  /** Set when a rise is bad news. */ invert?: boolean
}

export function BeforeAfterList({
  title,
  since,
  rows,
  className,
}: {
  title: string
  /** What it is compared with. */ since: string
  rows: ChangeRow[]
  className?: string
}) {
  return (
    <section className={cn("w-full rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <header className="flex justify-between gap-3 p-4 pb-2">
        <h3 className="font-medium">{title}</h3>
        <span className="text-muted-foreground">{since}</span>
      </header>
      <ul className="px-4 pb-2">
        {rows.map((row) => {
          const good = row.change === 0 ? undefined : row.change > 0 !== Boolean(row.invert)
          const color =
            good === undefined
              ? "text-muted-foreground dark:text-muted-foreground"
              : good
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-red-600 dark:text-red-400"
          return (
            <li key={row.label} className="flex items-center gap-3 border-t sm:gap-4 border-border/70 py-2.5 first:border-0">
              <span className="min-w-0 flex-1 truncate">{row.label}</span>
              <Sparkline values={row.trend} className={cn("w-14", color)} />
              <span className="min-w-16 text-right font-medium whitespace-nowrap tabular-nums">{row.value}</span>
              <span className={cn("w-12 text-right tabular-nums", color)}>
                {row.change > 0 ? "+" : row.change < 0 ? "−" : ""}
                {Math.abs(row.change)}%
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
