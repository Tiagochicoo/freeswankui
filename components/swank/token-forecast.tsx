import { linePath, niceCeil } from "@/components/swank/line-chart"
import { cn } from "@/lib/utils"

export type ForecastPoint = { low: number; likelyLow: number; mid: number; likelyHigh: number; high: number }

export function TokenForecast({
  title,
  past,
  forecast,
  note,
  unit = "M tokens",
  className,
}: {
  title: string
  /** Use per week so far. */ past: number[]
  /** Weeks ahead, with a wide and a narrow range. */ forecast: ForecastPoint[]
  note?: { week: number; label: string }
  unit?: string
  className?: string
}) {
  const count = past.length + forecast.length - 1
  const max = niceCeil(Math.max(...past, ...forecast.map((point) => point.high)))
  const x = (i: number) => (i / count) * 100
  const y = (value: number) => 100 - (value / max) * 100
  const start = past.at(-1)!
  const fan = (low: "low" | "likelyLow", high: "high" | "likelyHigh") => {
    const up: [number, number][] = [[x(past.length - 1), y(start)], ...forecast.map((p, i): [number, number] => [x(past.length + i), y(p[high])])]
    const down = forecast.map((p, i): [number, number] => [x(past.length + i), y(p[low])]).reverse()
    return `${linePath(up, "straight")} ${down.map(([a, b]) => `L${a} ${b}`).join(" ")} Z`
  }
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <figcaption className="flex items-start justify-between">
        <div>
          <h3 className="text-muted-foreground">{title}</h3>
          <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] tabular-nums">
            {forecast.at(-1)!.mid}{" "}
            <span className="text-[13px] font-normal tracking-normal text-muted-foreground">
              {unit} expected in {forecast.length} weeks
            </span>
          </p>
        </div>
      </figcaption>
      <div
        role="img"
        aria-label={`${title}. ${start} ${unit} now, between ${forecast.at(-1)!.low} and ${forecast.at(-1)!.high} in ${forecast.length} weeks.`}
        className="relative mt-6 h-40"
      >
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <path d={fan("low", "high")} className="fill-blue-500/12" />
          <path d={fan("likelyLow", "likelyHigh")} className="fill-blue-500/22" />
          <path
            d={linePath(
              past.map((v, i) => [x(i), y(v)]),
              "straight"
            )}
            fill="none"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={linePath([[x(past.length - 1), y(start)], ...forecast.map((p, i): [number, number] => [x(past.length + i), y(p.mid)])], "straight")}
            fill="none"
            className="stroke-blue-600 dark:stroke-blue-400"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span aria-hidden className="absolute inset-y-0 w-px bg-foreground/25" style={{ left: `${x(past.length - 1)}%` }}>
          <span className="absolute top-full mt-1 -translate-x-1/2 text-[11px] text-muted-foreground">Now</span>
        </span>
        {note && (
          <span
            className="absolute -translate-x-1/2 -translate-y-full pb-5 text-[11px] whitespace-nowrap text-muted-foreground"
            style={{ left: `${x(note.week)}%`, top: `${y(past[note.week])}%` }}
          >
            {note.label}
          </span>
        )}
      </div>
      <div className="mt-7 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-blue-500/45" />
          Likely
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-blue-500/20" />
          Possible
        </span>
      </div>
    </figure>
  )
}
