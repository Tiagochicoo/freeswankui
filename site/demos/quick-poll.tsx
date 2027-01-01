import * as React from "react"

import { type PollOption, QuickPoll } from "@/components/swank/quick-poll"

const options: PollOption[] = [
  { id: "lake", label: "A day at the lake", votes: 7, people: ["Ana Beck", "Ryo Tanabe", "Leela Varma", "Tom Reed"] },
  { id: "cook", label: "Cooking class", votes: 5, people: ["Carla Pinto", "Idris Kaplan"] },
  { id: "climb", label: "Climbing hall", votes: 3, people: ["Britt Nyholm"] },
]

export default function Demo() {
  const [vote, setVote] = React.useState<string | undefined>("cook")
  return (
    <QuickPoll
      className="max-w-sm"
      question="Where should the team go this summer?"
      options={options}
      value={vote}
      onValueChange={setVote}
      ends="Ends on Friday"
    />
  )
}
