import * as React from "react"

import { MindSphere, type MindState } from "@/components/swank/mind-sphere"
import { SegmentedControl } from "@/components/swank/segmented-control"

const all: MindState[] = ["listening", "thinking", "searching", "writing", "done"]

export default function Demo() {
  const [state, setState] = React.useState<MindState>("thinking")
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <MindSphere state={state} />
      <SegmentedControl
        label="State"
        value={state}
        onValueChange={setState}
        options={all.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) }))}
      />
    </div>
  )
}
