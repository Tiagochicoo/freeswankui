import * as React from "react"
import { Check } from "lucide-react"

import { GoalRings, ProgressRing } from "@/components/swank/progress-ring"

export default function Demo() {
  const [done, setDone] = React.useState(62)
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-6">
      <GoalRings
        label="Today's practice"
        goals={[
          { label: "Reading", value: 34, max: 40, unit: "pages", tone: "blue" },
          { label: "Walking", value: 5200, max: 8000, unit: "steps", tone: "green" },
          { label: "Piano", value: 12, max: 30, unit: "min", tone: "amber" },
        ]}
      />
      <div className="flex items-center gap-5 border-t border-border/70 pt-6">
        <button
          type="button"
          aria-label="Pack one more box"
          onClick={() => setDone(done >= 100 ? 0 : Math.min(100, done + 19))}
          className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ProgressRing label="Boxes packed" value={done} tone={done === 100 ? "green" : "neutral"} size={72}>
            {done === 100 ? <Check aria-hidden className="size-6 text-emerald-600 dark:text-emerald-400" /> : undefined}
          </ProgressRing>
        </button>
        <ProgressRing label="Storage" value={91} tone="red" size={48} />
        <ProgressRing label="Upload" value={40} tone="violet" size={28} />
        <ProgressRing label="Syncing" size={28} />
        <ProgressRing label="Saving" size={16} tone="blue" />
      </div>
    </div>
  )
}
