import * as React from "react"

import { ExperimentCard } from "@/components/swank/experiment-card"

export default function Demo() {
  const [winner, setWinner] = React.useState<string>()
  return (
    <ExperimentCard
      className="max-w-sm"
      title="Sign-up button text"
      detail="Day 9, 12,480 visitors"
      metrics={["Sign-ups", "Paid"]}
      confidence={96}
      winner={winner}
      onPick={setWinner}
      onUndo={() => setWinner(undefined)}
      variants={[
        { name: "Get started", rates: { "Sign-ups": 4.1, Paid: 1.2 }, trend: [4, 4, 5, 4, 4, 5] },
        { name: "Try it free", rates: { "Sign-ups": 4.9, Paid: 1.1 }, trend: [3, 4, 5, 6, 7, 8] },
      ]}
    />
  )
}
