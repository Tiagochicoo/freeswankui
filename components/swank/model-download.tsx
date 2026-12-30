"use client"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { Card } from "@/components/swank/card"
import { clock } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type ModelLayer = { id: string; /** Size in GB. */ size: number; /** 0 to 1 */ done: number }

export function ModelDownload({
  name,
  layers,
  /** GB per second. */ speed,
  state,
  onCancel,
  onUse,
  className,
}: {
  name: string
  layers: ModelLayer[]
  speed: number
  state: "downloading" | "checking" | "loading" | "ready"
  onCancel?: () => void
  onUse?: () => void
  className?: string
}) {
  const total = layers.reduce((sum, layer) => sum + layer.size, 0)
  const got = layers.reduce((sum, layer) => sum + layer.size * layer.done, 0)
  const label = {
    downloading: `${got.toFixed(1)} of ${total.toFixed(1)} GB, ${clock((total - got) / speed)} left`,
    checking: "Checking the files",
    loading: "Loading into memory",
    ready: "Ready to use",
  }[state]
  return (
    <Card
      className={className}
      title={name}
      description={
        <span role="status" className="tabular-nums">
          {state === "ready" || state === "downloading" ? label : <ShimmerText>{label}</ShimmerText>}
        </span>
      }
      action={
        state === "ready" ? (
          <SwankButton size="sm" variant="primary" onClick={onUse}>
            Use it
          </SwankButton>
        ) : (
          <SwankButton size="sm" onClick={onCancel}>
            Cancel
          </SwankButton>
        )
      }
    >
      <ul className="space-y-2">
        {layers.map((layer) => (
          <li key={layer.id} className="flex items-center gap-3 text-xs">
            <code className="w-16 text-muted-foreground">{layer.id}</code>
            <span
              role="progressbar"
              aria-label={`Layer ${layer.id}`}
              aria-valuenow={Math.round(layer.done * 100)}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/8"
            >
              <span
                className={cn("block h-full rounded-full transition-[width] duration-300", layer.done >= 1 ? tones.green.solid : tones.blue.solid)}
                style={{ width: `${layer.done * 100}%` }}
              />
            </span>
            <span className="w-12 text-right text-muted-foreground tabular-nums">
              {layer.size < 0.1 ? `${Math.round(layer.size * 1000)} MB` : `${layer.size} GB`}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
