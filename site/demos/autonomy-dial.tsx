import * as React from "react"

import { AutonomyDial } from "@/components/swank/autonomy-dial"

export default function Demo() {
  const [value, setValue] = React.useState(1)
  return (
    <AutonomyDial
      className="w-full max-w-xs"
      value={value}
      onValueChange={setValue}
      actions={[
        { id: "1", label: "Read orders and mail", from: 0 },
        { id: "2", label: "Draft replies", from: 0 },
        { id: "3", label: "Send replies", from: 1 },
        { id: "4", label: "Refund up to $50", from: 2 },
        { id: "5", label: "Delete anything", from: 2, locked: true },
      ]}
    />
  )
}
