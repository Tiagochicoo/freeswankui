import * as React from "react"

import { type BillingPhase, BillingSchedule } from "@/components/swank/billing-schedule"

export default function Demo() {
  const [value, setValue] = React.useState<BillingPhase>({
    start: new Date(),
    months: 12,
    discount: 10,
    minimum: 0,
    lines: [
      { id: "1", name: "Team plan", price: 48, quantity: 20, repeat: "Monthly" },
      { id: "2", name: "Setup", price: 900, quantity: 1, repeat: "Once" },
    ],
  })
  return <BillingSchedule className="max-w-2xl" value={value} onValueChange={setValue} />
}
