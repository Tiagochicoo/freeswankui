import { Sankey } from "@/components/swank/sankey"
import { cn } from "@/lib/utils"

export type CacheHitsProps = {
  sources: { label: string; requests: number; /** Share found in the cache, 0 to 1. */ hits: number }[]
  saved: string
  className?: string
}

export function CacheHits({ sources, saved, className }: CacheHitsProps) {
  const total = sources.reduce((sum, source) => sum + source.requests, 0)
  const hit = Math.round(sources.reduce((sum, source) => sum + source.requests * source.hits, 0))
  return (
    <div className={cn("w-full rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70", className)}>
      <dl className="mb-5 grid grid-cols-[auto_auto_1fr] gap-x-8 gap-y-2 max-sm:gap-x-5">
        {[
          ["Found in the cache", `${Math.round((hit / total) * 100)}%`],
          ["Requests", total.toLocaleString("en-US")],
          ["Saved", saved],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-lg leading-7 font-semibold tracking-[-0.02em] tabular-nums max-sm:text-base">{value}</dd>
          </div>
        ))}
      </dl>
      <Sankey
        label="Requests through the cache"
        height={220}
        nodes={[
          ...sources.map((source, i) => ({ id: source.label, label: source.label, column: 0, tone: (["violet", "blue", "amber"] as const)[i % 3] })),
          { id: "cache", label: "Cache", column: 1, tone: "gray" },
          { id: "hit", label: "Instant answer", column: 2, tone: "green" },
          { id: "miss", label: "Asked the model", column: 2, tone: "amber" },
        ]}
        links={[
          ...sources.map((source) => ({ from: source.label, to: "cache", value: source.requests })),
          { from: "cache", to: "hit", value: hit },
          { from: "cache", to: "miss", value: total - hit },
        ]}
      />
    </div>
  )
}
