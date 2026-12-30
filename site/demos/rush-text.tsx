import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { RushText } from "@/components/swank/rush-text"
import { SegmentedControl } from "@/components/swank/segmented-control"

const spans = { Day: ["$1,318", "42 orders"], Week: ["$9,762", "307 orders"], Month: ["$41,085", "1,286 orders"], Year: ["$461,449", "14,902 orders"] }
type Span = keyof typeof spans
const names = Object.keys(spans) as Span[]

export default function Demo() {
  const [span, setSpan] = React.useState<Span>("Month")
  const [touched, setTouched] = React.useState(false)
  useEvery(2600, !touched, () => setSpan((now) => names[(names.indexOf(now) + 1) % names.length]))
  const [value, orders] = spans[span]
  return (
    <section className="w-full max-w-md rounded-2xl bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.16)] ring-1 ring-border">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm font-medium text-muted-foreground">Sales</h2>
        <SegmentedControl label="Period" options={names} value={span} onValueChange={(next) => { setTouched(true); setSpan(next as Span) }} />
      </div>
      <p className="mt-8 overflow-hidden pr-2"><RushText value={value} className="text-5xl leading-tight font-semibold tracking-[-0.055em] sm:text-6xl" /></p>
      <p className="mt-2 text-sm text-muted-foreground tabular-nums">{orders}</p>
    </section>
  )
}
