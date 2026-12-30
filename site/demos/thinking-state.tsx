import * as React from "react"
import { Calculator, Globe, Scale } from "lucide-react"

import { StreamedText } from "@/components/swank/response-stream"
import { useSteps } from "@/components/swank/elapsed-time"
import { ThinkingState } from "@/components/swank/thinking-state"

const answer = "Stay in Belém. It is quiet, a house for twelve costs about $310 a night in March, and the tram takes you into town in 20 minutes."

export default function Demo() {
  const [done, setDone] = React.useState(false)
  const [words] = useSteps(done ? answer.split(" ").length : 0, 40)
  return (
    <div className="min-h-64 w-full max-w-md">
      <ThinkingState
        onFinish={() => setDone(true)}
        steps={[
          { label: "Reading your question", detail: "You want a quiet place for twelve people in Lisbon." },
          { label: "Searching the web", icon: <Globe />, sources: ["City Guide", "Quiet Stays", "Tram Maps", "Local News"] },
          { label: "Comparing three areas", icon: <Scale />, detail: "Alfama is walkable. Belém is calm but far from the airport." },
          { label: "Checking prices for March", icon: <Calculator /> },
        ]}
      />
      {done && <StreamedText text={answer} words={words} className="mt-2 text-sm" />}
    </div>
  )
}
