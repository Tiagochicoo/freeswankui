import * as React from "react"
import { Gauge, Scale, Zap } from "lucide-react"

import { MenuSelect } from "@/components/swank/menu-select"

export default function Demo() {
  const [range, setRange] = React.useState("This week")
  const [mode, setMode] = React.useState("balanced")
  return (
    <div className="flex flex-wrap gap-2">
      <MenuSelect label="Range" options={["Today", "This week", "This month"]} value={range} onValueChange={setRange} />
      <MenuSelect
        label="Mode"
        value={mode}
        onValueChange={setMode}
        options={[
          { value: "fast", label: "Fast", icon: <Zap />, description: "Short answers in seconds" },
          { value: "balanced", label: "Balanced", icon: <Scale />, description: "Good for most work" },
          { value: "deep", label: "Deep", icon: <Gauge />, description: "Takes its time" },
        ]}
      />
    </div>
  )
}
