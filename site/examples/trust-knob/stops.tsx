import * as React from "react"

import { TrustKnob } from "@/components/swank/trust-knob"

export default function Example() {
  const [value, setValue] = React.useState(2)
  return (
    <TrustKnob
      className="w-full max-w-xs"
      stops={["Watch", "Draft", "Ask", "Act", "Run"]}
      labels={{ dial: "What Finch may do", alone: "Finch does this alone", asks: "Finch checks with you" }}
      value={value}
      onValueChange={setValue}
      actions={[
        { id: "read", label: "Read the shared inbox", from: 0 },
        { id: "draft", label: "Write drafts", from: 1 },
        { id: "label", label: "Sort and label mail", from: 2 },
        { id: "send", label: "Answer regulars", from: 3 },
        { id: "book", label: "Book a courier", from: 4 },
      ]}
    />
  )
}
