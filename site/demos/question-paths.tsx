import * as React from "react"

import { QuestionPaths } from "@/components/swank/question-paths"

export default function Demo() {
  const [route, setRoute] = React.useState<Record<string, number>>({ a: 0, b: 1 })
  return (
    <QuestionPaths
      className="max-w-3xl"
      route={route}
      onRouteChange={setRoute}
      tree={{
        id: "a",
        ask: "Is the boiler still running?",
        answers: [
          {
            label: "Yes",
            next: {
              id: "b",
              ask: "Does it leak water?",
              answers: [
                { label: "Yes", next: { id: "r1", result: "Send help today", tone: "red" } },
                { label: "No", next: { id: "r2", result: "Book a visit", tone: "amber" } },
              ],
            },
          },
          {
            label: "No",
            next: {
              id: "c",
              ask: "Is there a warranty?",
              answers: [
                { label: "Yes", next: { id: "r3", result: "Replace it", tone: "green" } },
                { label: "No", next: { id: "r4", result: "Make an offer", tone: "blue" } },
              ],
            },
          },
        ],
      }}
    />
  )
}
