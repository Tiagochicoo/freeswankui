import { AgentMark } from "@/components/swank/agent-mark"
import { tones } from "@/components/swank/badge"
import { RollingNumber } from "@/components/swank/reaction-bar"
import { cn } from "@/lib/utils"

export type AgentQueueProps = {
  waiting: string[]
  workers: { name: string; job?: string; /** 0 to 100 */ progress?: number }[]
  done: number
  failed: number
  /** Waiting jobs over time. */ depth: number[]
  className?: string
}

export function AgentQueue({ waiting, workers, done, failed, depth, className }: AgentQueueProps) {
  const max = Math.max(...depth, 4)
  return (
    <section aria-label="Queue" className={cn("w-full rounded-2xl bg-card p-5 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <div className="grid gap-4 sm:grid-cols-[1fr_1.4fr_.7fr]">
        <div>
          <h3 className="mb-2 flex justify-between font-medium">
            Waiting<span className="text-muted-foreground tabular-nums">{waiting.length}</span>
          </h3>
          <ul className="space-y-1.5">
            {waiting.slice(0, 4).map((job) => (
              <li
                key={job}
                className="truncate rounded-lg bg-muted/60 px-2.5 py-1.5 transition-[opacity,translate] duration-300 motion-safe:starting:-translate-x-3 motion-safe:starting:opacity-0"
              >
                {job}
              </li>
            ))}
            {waiting.length > 4 && <li className="px-2.5 text-xs text-muted-foreground">{waiting.length - 4} more</li>}
            {waiting.length === 0 && <li className="px-2.5 py-1.5 text-muted-foreground">Nothing is waiting</li>}
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-medium">Working</h3>
          <ul className="space-y-1.5">
            {workers.map((worker) => (
              <li
                key={worker.name}
                className={cn(
                  "relative flex h-9 items-center gap-2 overflow-hidden rounded-lg px-2.5 ring-1 ring-border/70 ring-inset",
                  !worker.job && "bg-muted/40"
                )}
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-0 bg-blue-500/12 transition-[width] duration-700 motion-reduce:transition-none"
                  style={{ width: `${worker.job ? (worker.progress ?? 0) : 0}%` }}
                />
                <AgentMark name={worker.name} working={Boolean(worker.job)} className="relative" />
                <span className="relative min-w-0 flex-1 truncate">{worker.job ?? <span className="text-muted-foreground">Free</span>}</span>
                {worker.job && <span className="relative text-xs text-muted-foreground tabular-nums">{worker.progress}%</span>}
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid grid-cols-2 content-start gap-2 sm:grid-cols-1">
          {(
            [
              ["Done", done, "green"],
              ["Failed", failed, "red"],
            ] as const
          ).map(([label, value, tone]) => (
            <div key={label} className="rounded-xl bg-muted/50 p-3">
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className={cn("text-xl font-semibold", tones[tone].text)}>
                <RollingNumber value={value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <h3 className="mt-5 mb-2 text-xs text-muted-foreground">Jobs waiting over time</h3>
      <div role="img" aria-label={`Now ${depth.at(-1)} waiting, at most ${Math.max(...depth)}`} className="flex h-14 items-end gap-[3px]">
        {depth.map((value, i) => (
          <span
            key={i}
            className={cn("flex-1 rounded-[3px] transition-[height] duration-300", i === depth.length - 1 ? tones.blue.solid : "bg-blue-500/30")}
            style={{ height: `${Math.max(4, (value / max) * 100)}%` }}
          />
        ))}
      </div>
    </section>
  )
}
