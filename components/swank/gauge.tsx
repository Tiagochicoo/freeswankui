import { cn } from "@/lib/utils"

export function Gauge({
  label,
  value,
  max = 100,
  caption,
  className,
}: {
  label: string
  value: number
  max?: number
  /** A quiet line under the number. */ caption?: string
  className?: string
}) {
  const ticks = 41
  const filled = Math.round((value / max) * ticks)
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn("relative w-full max-w-60", className)}
    >
      <svg aria-hidden viewBox="0 0 120 64" className="w-full">
        {Array.from({ length: ticks }, (_, i) => {
          const angle = Math.PI * (1 + i / (ticks - 1))
          const [c, s] = [Math.cos(angle), Math.sin(angle)]
          return (
            <line
              key={i}
              x1={60 + c * 44}
              y1={60 + s * 44}
              x2={60 + c * 56}
              y2={60 + s * 56}
              strokeWidth="2"
              strokeLinecap="round"
              className={cn("transition-colors", i < filled ? "stroke-blue-600 dark:stroke-blue-500" : "stroke-foreground/12")}
            />
          )
        })}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <div className="text-2xl font-semibold tracking-[-0.02em] tabular-nums">{value}</div>
        <div className="text-xs text-muted-foreground">{caption ?? label}</div>
      </div>
    </div>
  )
}
