import * as React from "react"

import { Slider } from "@/components/swank/slider"

export default function Demo() {
  const [warmth, setWarmth] = React.useState(0.4)
  const [size, setSize] = React.useState(65)
  const [corner, setCorner] = React.useState(24)
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <div aria-hidden className="mb-4 flex h-28 items-center justify-center rounded-lg bg-muted/70">
        <span
          className="size-16 bg-linear-to-br from-brand-400 to-brand-700 shadow-lg shadow-brand-900/25"
          style={{ opacity: size / 100, borderRadius: corner, filter: `hue-rotate(${warmth * 180 - 72}deg)` }}
        />
      </div>
      <Slider label="Freedom" min={0} max={1} step={0.1} value={warmth} onValueChange={setWarmth} format={(value) => value.toFixed(1)} />
      <Slider label="Opacity" value={size} onValueChange={setSize} format={(value) => `${value}%`} />
      <Slider label="Corners" max={32} value={corner} onValueChange={setCorner} format={(value) => `${value}px`} />
    </div>
  )
}
