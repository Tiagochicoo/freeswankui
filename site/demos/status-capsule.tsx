import * as React from "react"
import { Mail, Pencil, Phone, Search } from "lucide-react"

import { StatusCapsule } from "@/components/swank/status-capsule"

export default function Demo() {
  const steps = [
    { label: "Reading mail", icon: <Mail /> },
    { label: "Looking up order 4817", icon: <Search /> },
    { label: "Calling the carrier", icon: <Phone /> },
    { label: "Writing the reply", icon: <Pencil /> },
  ]
  const [at, setAt] = React.useState(1)
  const [paused, setPaused] = React.useState(false)
  React.useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setAt((at + 1) % 5), 2800)
    return () => clearTimeout(timer)
  }, [at, paused])
  return (
    <div className="flex min-h-72 flex-col items-center gap-4">
      <StatusCapsule
        agent="Finch"
        at={2}
        steps={[{ label: "Listing suppliers" }, { label: "Reading prices" }, { label: "Comparing 14 mills" }, { label: "Writing a summary" }]}
      />
      <StatusCapsule defaultOpen seconds={48} agent="Baton" steps={steps} at={at} paused={paused} onPausedChange={setPaused} onStop={() => setAt(4)} />
    </div>
  )
}
