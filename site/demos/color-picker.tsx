import * as React from "react"

import { ColorPanel } from "@/components/swank/color-picker"
import { lifted } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

const presets = [
  { name: "Ocean", value: "#2563eb" },
  { name: "Grass", value: "#16a34a" },
  { name: "Clay", value: "#ea580c" },
  { name: "Plum", value: "#9333ea" },
  { name: "Rose", value: "#e11d48" },
  { name: "Ink", value: "#334155" },
]
export default function Demo() {
  const [value, setValue] = React.useState("#2563eb")
  return (
    <div className={cn("rounded-xl bg-popover", lifted)}>
      <ColorPanel label="Brand color" value={value} onValueChange={setValue} presets={presets} />
    </div>
  )
}
