import { cn } from "@/lib/utils"

export type ThresholdBarsProps = {
  title: string
  note?: string
  data: { label: string; value: number; /** Drawn faintly, such as a day off. */ off?: boolean }[]
  limit: number
  format?: (value: number) => string
  className?: string
}

export function ThresholdBars({ title, note, data, limit, format = String, className }: ThresholdBarsProps) {
  const most = Math.max(limit * 1.15, ...data.map((item) => item.value))
  return (
    <figure className={cn("w-full rounded-2xl bg-card p-3 text-xs shadow-xs ring-1 ring-border/70", className)}>
      <figcaption className="mb-3 flex justify-between">
        <span className="font-medium">{title}</span>
        {note && <span className="text-muted-foreground">{note}</span>}
      </figcaption>
      <div className="relative">
        <ul className="flex h-9 items-end gap-1">
          {data.map((item, i) => (
            <li
              key={i}
              title={`${item.label}: ${format(item.value)}`}
              className={cn("flex-1 rounded-[3px]", item.off ? "bg-foreground/8" : item.value > limit ? "bg-foreground/35" : "bg-blue-500/45")}
              style={{ height: `${(item.value / most) * 100}%` }}
            >
              <span className="sr-only">
                {item.label}: {format(item.value)}
                {item.value > limit ? ", over the limit" : ""}
              </span>
            </li>
          ))}
        </ul>
        <span aria-hidden className="absolute inset-x-0 border-t border-dashed border-foreground/40" style={{ bottom: `${(limit / most) * 100}%` }} />
      </div>
      <div aria-hidden className="mt-1.5 flex gap-1 text-center text-[10px] text-muted-foreground">
        {data.map((item, i) => (
          <span key={i} className="flex-1">
            {item.label[0]}
          </span>
        ))}
      </div>
    </figure>
  )
}
