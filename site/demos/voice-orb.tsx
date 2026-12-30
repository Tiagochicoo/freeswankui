import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { VoiceOrb } from "@/components/swank/voice-orb"

const states = ["listening", "thinking", "speaking", "idle"] as const

export default function Demo() {
  const [index, setIndex] = React.useState(0)
  useEvery(2600, true, () => setIndex((now) => (now + 1) % states.length))
  return (
    <div className="flex flex-col items-center">
      <VoiceOrb state={states[index]} />
      <p className="text-sm text-muted-foreground capitalize">{states[index]}</p>
    </div>
  )
}
