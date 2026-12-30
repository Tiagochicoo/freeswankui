import * as React from "react"

import { Checkbox } from "@/components/swank/checkbox"

const options = ["New comments", "Mentions", "Weekly summary"]
export default function Demo() {
  const [on, setOn] = React.useState(["Mentions"])
  const [terms, setTerms] = React.useState(true)
  return (
    <div className="w-full max-w-xs space-y-3">
      <Checkbox
        label="All email"
        checked={on.length === options.length}
        indeterminate={on.length > 0 && on.length < options.length}
        onCheckedChange={(checked) => setOn(checked ? options : [])}
      />
      <div className="space-y-2 pl-6.5">
        {options.map((option) => (
          <Checkbox
            key={option}
            label={option}
            checked={on.includes(option)}
            onCheckedChange={(checked) => setOn(checked ? [...on, option] : on.filter((item) => item !== option))}
          />
        ))}
      </div>
      <Checkbox
        card
        label="Share usage data"
        description="Helps us find slow pages. No message content."
        checked={terms}
        onCheckedChange={setTerms}
      />
    </div>
  )
}
