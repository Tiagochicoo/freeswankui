import { useSteps } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ThinkingLoaderProps = {
  phases: string[]
  done?: string
  /** Milliseconds per phase. */ speed?: number
  className?: string
}

export function ThinkingLoader({ phases, done = "Done", speed = 1800, className }: ThinkingLoaderProps) {
  const [step] = useSteps(phases.length, speed)
  const ready = step >= phases.length
  return (
    <span
      role="status"
      className={cn("inline-flex h-8 items-center gap-2 rounded-full bg-card pr-3.5 pl-2.5 text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <svg
        viewBox="0 0 16 16"
        aria-hidden
        className={cn("size-4 transition-colors", ready ? "text-emerald-600 dark:text-emerald-400" : "text-blue-600 dark:text-blue-400")}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ready ? (
          <path d="M3.5 8.5l3 3 6-7" />
        ) : (
          Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              d="M8 1.5v3"
              transform={`rotate(${i * 45} 8 8)`}
              className="animate-pulse motion-reduce:animate-none"
              style={{ animationDelay: `${i * 125 - 1000}ms`, animationDuration: "1s" }}
            />
          ))
        )}
      </svg>
      <span key={step} className="transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0">
        {ready ? done : <ShimmerText>{phases[step]}</ShimmerText>}
      </span>
    </span>
  )
}
