"use client"

import { Card } from "@/components/swank/card"
import { cn } from "@/lib/utils"

export function CertaintySlider({
  samples,
  value,
  onValueChange,
  className,
}: {
  samples: { /** 0 to 1 */ sure: number; right: boolean }[]
  /** 0 to 1 */ value: number
  onValueChange: (value: number) => void
  className?: string
}) {
  const bins = Array.from({ length: 20 }, (_, i) => samples.filter((sample) => Math.min(19, Math.floor(sample.sure * 20)) === i))
  const most = Math.max(...bins.map((bin) => bin.length), 1)
  const alone = samples.filter((sample) => sample.sure >= value)
  const wrong = alone.filter((sample) => !sample.right).length
  return (
    <Card className={className} title="When may it act alone?" description={`At ${Math.round(value * 100)}% certainty or more`}>
      <div className="relative pt-2">
        <div aria-hidden className="flex h-28 items-end gap-1">
          {bins.map((bin, i) => {
            const on = (i + 0.5) / 20 >= value
            const bad = bin.filter((sample) => !sample.right).length
            return (
              <span
                key={i}
                className={cn("flex flex-1 flex-col justify-end overflow-hidden rounded-t-[min(4px,var(--radius,4px))] transition-opacity", !on && "opacity-30")}
                style={{ height: `${(bin.length / most) * 100}%` }}
              >
                <span className="bg-red-500" style={{ height: bin.length ? `${(bad / bin.length) * 100}%` : 0 }} />
                <span className="flex-1 bg-brand-600 dark:bg-brand-500" />
              </span>
            )
          })}
        </div>
        <span aria-hidden className="absolute top-0 bottom-5 w-0.5 -translate-x-1/2 rounded-full bg-foreground" style={{ left: `${value * 100}%` }} />
        <input
          type="range"
          aria-label="Certainty needed"
          aria-valuetext={`${Math.round(value * 100)}%`}
          min={0}
          max={100}
          step={5}
          value={Math.round(value * 100)}
          onChange={(event) => onValueChange(Number(event.target.value) / 100)}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 peer"
        />
        <div className="mt-1 flex justify-between rounded-sm text-xs text-muted-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring">
          <span>Unsure</span>
          <span>Certain</span>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-border/70 pt-4">
        {[
          ["Acts alone", `${Math.round((alone.length / samples.length) * 100)}%`],
          ["Asks you", String(samples.length - alone.length)],
          ["Mistakes", alone.length ? `${((wrong / alone.length) * 100).toFixed(1)}%` : "0%"],
        ].map(([label, text]) => (
          <div key={label}>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-lg font-semibold tracking-[-0.02em] tabular-nums">{text}</dd>
          </div>
        ))}
      </dl>
    </Card>
  )
}
