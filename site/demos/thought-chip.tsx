import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { ThoughtChip } from "@/components/swank/thought-chip"

export default function Demo() {
  const [run, setRun] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <ThoughtChip key={run} phases={["Thinking", "Reading 14 files", "Checking the numbers", "Writing"]} done="Ready in 7s" />
      <SwankButton size="sm" variant="ghost" onClick={() => setRun(run + 1)}>
        Play again
      </SwankButton>
    </div>
  )
}
