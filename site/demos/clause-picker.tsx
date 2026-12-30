import * as React from "react"

import { type Clause, type ClauseChoice, ClausePicker } from "@/components/swank/clause-picker"

const clauses: Clause[] = [
  {
    id: "pay",
    title: "Payment",
    standard: 1,
    versions: [
      { name: "Mild", lean: -1, text: "The Client pays each invoice within [60] days." },
      { name: "Middle", lean: 0, text: "The Client pays each invoice within [30] days. Late payments cost [1]% a month." },
      {
        name: "Strict",
        lean: 1,
        text: "The Client pays half before work begins and the rest within [14] days. Late payments cost [2]% a month, and work stops until they arrive.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes",
    standard: 1,
    versions: [
      { name: "Mild", lean: -1, text: "The Client may ask for changes until the work is approved." },
      { name: "Middle", lean: 0, text: "The Client may ask for changes [2] times. More changes are billed by the hour." },
      { name: "Strict", lean: 1, text: "The Client may ask for changes [1] time, within [5] days. More changes need a new agreement." },
    ],
  },
  {
    id: "secret",
    title: "Keeping things private",
    standard: 1,
    optional: true,
    versions: [
      { name: "Mild", lean: -1, text: "The Studio keeps everything it learns from the Client private, without a time limit." },
      { name: "Middle", lean: 0, text: "Both sides keep what they learn from each other private for [3] years." },
      {
        name: "Strict",
        lean: 1,
        text: "Both sides keep what they learn from each other private for [1] year. The Studio may show the finished work.",
      },
    ],
  },
]

export default function Demo() {
  const [value, setValue] = React.useState<Record<string, ClauseChoice>>({ pay: { version: 2 } })
  return (
    <div className="w-full max-w-2xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <ClausePicker title="Design work agreement" clauses={clauses} value={value} onValueChange={setValue} sides={["Client", "Studio"]} />
      <p className="mt-3 text-xs text-muted-foreground">Sample wording to show the component. It is not legal advice.</p>
    </div>
  )
}
