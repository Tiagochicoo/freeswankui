import * as React from "react"
import { Mail, Pencil, Phone, Search } from "lucide-react"

import { AgentIsland } from "@/components/swank/agent-island"

export default function Demo() {
  const steps = [
    { label: "Reading mail", icon: <Mail /> },
    { label: "Looking up order 4817", icon: <Search /> },
    { label: "Calling the carrier", icon: <Phone /> },
    { label: "Writing", icon: <Pencil /> },
  ]
  const [at, setAt] = React.useState(1)
  const [paused, setPaused] = React.useState(false)
  React.useEffect(() => {
    if (paused) return
    const timer = setTimeout(() => setAt((at + 1) % 5), 2400)
    return () => clearTimeout(timer)
  }, [at, paused])
  return (
    <div className="flex min-h-52 items-start justify-center pt-4">
      <AgentIsland agent="Baton" steps={steps} at={at} paused={paused} onPausedChange={setPaused} onStop={() => setAt(4)} />
    </div>
  )
}
