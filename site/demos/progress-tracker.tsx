import * as React from "react"

import { ProgressTracker } from "@/components/swank/progress-tracker"

export default function Demo() {
  const [done, setDone] = React.useState(["a", "b"])
  return (
    <ProgressTracker
      title="Get started"
      done={done}
      onToggle={(id) => setDone(done.includes(id) ? done.filter((d) => d !== id) : [...done, id])}
      steps={[
        { id: "a", label: "Create your workspace" },
        { id: "b", label: "Invite a teammate" },
        { id: "c", label: "Connect your inbox", detail: "Takes about a minute", action: { label: "Connect", onClick: () => setDone([...done, "c"]) } },
        { id: "d", label: "Send a first reply", detail: "Try it on a test message" },
      ]}
    />
  )
}
