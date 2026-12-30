import * as React from "react"
import { PartyPopper } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { ProgressTracker } from "@/components/swank/progress-tracker"

export default function Example() {
  const [done, setDone] = React.useState(["seeds", "beds"])
  return (
    <ProgressTracker
      title="Get the garden ready"
      done={done}
      onToggle={(id) => setDone(done.includes(id) ? done.filter((d) => d !== id) : [...done, id])}
      steps={[
        { id: "seeds", label: "Order the seeds" },
        { id: "beds", label: "Clear the beds" },
        { id: "water", label: "Fill the water barrel", detail: "The last step" },
      ]}
      finished={
        <div className="flex items-center gap-3">
          <PartyPopper aria-hidden className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p className="flex-1 font-medium">All done. Time to plant.</p>
          <SwankButton size="sm" onClick={() => setDone([])}>
            Start over
          </SwankButton>
        </div>
      }
    />
  )
}
