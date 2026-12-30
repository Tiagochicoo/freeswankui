import * as React from "react"
import { Play } from "lucide-react"

import { SplitButton } from "@/components/swank/split-button"

export default function Demo() {
  const [last, setLast] = React.useState("Nothing sent yet")
  return (
    <div className="space-y-3 text-center">
      <div className="flex gap-3">
        <SplitButton
          variant="primary"
          onClick={() => setLast("Sent now")}
          items={[
            { label: "Send in the morning", onSelect: () => setLast("Goes out at 8:00") },
            { label: "Save for later", onSelect: () => setLast("Saved") },
          ]}
        >
          Send
        </SplitButton>
        <SplitButton
          onClick={() => setLast("Test started")}
          items={[
            { label: "Test with old data", onSelect: () => setLast("Test with old data started") },
            { label: "Stop after this step", onSelect: () => setLast("Stops after this step") },
          ]}
        >
          <Play />
          Test
        </SplitButton>
      </div>
      <p role="status" className="text-xs text-muted-foreground">
        {last}
      </p>
    </div>
  )
}
