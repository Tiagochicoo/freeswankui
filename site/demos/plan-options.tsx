import * as React from "react"

import { PlanOptions } from "@/components/swank/plan-options"

export default function Demo() {
  const [value, setValue] = React.useState("keep")
  return (
    <PlanOptions
      className="max-w-xs"
      label="Ways forward"
      value={value}
      onValueChange={setValue}
      format={(amount) => `$${amount}k`}
      options={[
        { value: "keep", label: "Leave it as it is", detail: "11 days over target", amount: 42 },
        { value: "order", label: "Move one site up", detail: "Silo Nine jumps the line", amount: 27 },
        { value: "crew", label: "Hire another crew", detail: "Every site on target", amount: 18 },
      ]}
    />
  )
}
