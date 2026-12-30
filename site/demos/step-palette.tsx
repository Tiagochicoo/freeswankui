import * as React from "react"
import { Clock, Sparkles, Split, Tags, TextCursorInput } from "lucide-react"

import { StepPalette } from "@/components/swank/step-palette"

export default function Demo() {
  const [added, setAdded] = React.useState<string[]>([])
  return (
    <div className="w-full max-w-64">
      <StepPalette
        onAdd={(step) => setAdded((old) => [...old, step.label])}
        groups={[
          {
            label: "Begin with",
            steps: [
              { id: "form", label: "Form", icon: <TextCursorInput />, hint: "When someone fills it in" },
              { id: "clock", label: "Clock", icon: <Clock />, hint: "At a set time" },
            ],
          },
          {
            label: "Think",
            steps: [
              { id: "write", label: "Write", icon: <Sparkles />, hint: "Ask a model for text" },
              { id: "sort", label: "Sort", icon: <Tags />, hint: "Pick a label" },
              { id: "split", label: "Split", icon: <Split />, hint: "Go one of two ways" },
            ],
          },
        ]}
      />
      <p role="status" className="mt-4 h-4 truncate text-xs text-muted-foreground">
        {added.length > 0 && `Added ${added.join(", ")}`}
      </p>
    </div>
  )
}
