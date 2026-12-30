import * as React from "react"

import { RiskGrid } from "@/components/swank/risk-grid"

export default function Demo() {
  const [handled, setHandled] = React.useState<string[]>(["4"])
  return (
    <RiskGrid
      className="max-w-2xl"
      handled={handled}
      onHandledChange={setHandled}
      threats={[
        {
          id: "1",
          title: "Orders hidden in a web page",
          chance: 4,
          damage: 5,
          how: "A page the agent reads contains text that tells it to send files elsewhere.",
          defense: "Treat page text as data, and ask a person before anything leaves the network.",
        },
        {
          id: "2",
          title: "Too many rights",
          chance: 3,
          damage: 4,
          how: "The agent can delete records although it only needs to read them.",
          defense: "Give it a read-only key and add rights for one task at a time.",
        },
        {
          id: "3",
          title: "Endless loop",
          chance: 4,
          damage: 2,
          how: "Two agents keep answering each other and burn the budget.",
          defense: "Stop any run after 40 steps or five dollars.",
        },
        {
          id: "4",
          title: "Stolen key",
          chance: 2,
          damage: 5,
          how: "A key ends up in a log file.",
          defense: "Keys stay in the vault and change every night.",
        },
        {
          id: "5",
          title: "Old information",
          chance: 2,
          damage: 2,
          how: "The agent answers from last year's handbook.",
          defense: "Show the date of every source.",
        },
      ]}
    />
  )
}
