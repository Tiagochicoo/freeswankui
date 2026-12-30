import * as React from "react"
import { Gauge, Telescope, Zap } from "lucide-react"

import { type Effort, ModelList } from "@/components/swank/model-picker"

export default function Demo() {
  const [model, setModel] = React.useState("Balanced")
  const [effort, setEffort] = React.useState<Effort | undefined>("Medium")
  return (
    <div className="rounded-2xl bg-card p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_40px_-12px_rgb(0_0_0/0.18)] ring-1 ring-border">
      <ModelList
        models={[
          { name: "Deep", detail: "For hard questions", speed: 2, quality: 5, cost: 5, price: "First word in 2.1s", thinks: true, tag: "New", icon: <Telescope /> },
          { name: "Balanced", detail: "For everyday work", speed: 4, quality: 4, cost: 3, price: "First word in 0.8s", thinks: true, icon: <Gauge /> },
          { name: "Quick", detail: "For short answers", speed: 5, quality: 3, cost: 1, price: "First word in 0.3s", icon: <Zap /> },
        ]}
        value={model}
        onValueChange={setModel}
        effort={effort}
        onEffortChange={setEffort}
      />
    </div>
  )
}
