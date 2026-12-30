import { Eye, Scale, Split, Zap } from "lucide-react"

import { DecisionCycle } from "@/components/swank/decision-cycle"
import { useSteps } from "@/components/swank/elapsed-time"

const results = [
  "Humidity is up, waits for the forecast",
  "Rain is certain, closes the roof vents",
  "Soil is wet enough, skips watering",
  "Sun is back, opens two vents",
]
export default function Demo() {
  const [tick] = useSteps(100000, 1300)
  return (
    <DecisionCycle
      className="w-full max-w-xs"
      at={tick % 4}
      rounds={results.slice(0, 1 + (Math.floor(tick / 4) % 4))}
      stages={[
        { id: "1", label: "Observe", icon: <Eye /> },
        { id: "2", label: "Weigh up", icon: <Scale /> },
        { id: "3", label: "Decide", icon: <Split /> },
        { id: "4", label: "Act", icon: <Zap /> },
      ]}
    />
  )
}
