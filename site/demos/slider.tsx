import * as React from "react"

import { Slider } from "@/components/swank/slider"

export default function Demo() {
  const [warmth, setWarmth] = React.useState(0.4)
  const [size, setSize] = React.useState(65)
  return (
    <div className="w-full max-w-xs space-y-2">
      <Slider label="Freedom" min={0} max={1} step={0.1} value={warmth} onValueChange={setWarmth} format={(value) => value.toFixed(1)} />
      <Slider label="Opacity" value={size} onValueChange={setSize} format={(value) => `${value}%`} />
    </div>
  )
}
