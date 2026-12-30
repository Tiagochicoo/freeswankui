import * as React from "react"

import { type RuleRow, RuleTable } from "@/components/swank/rule-table"

export default function Demo() {
  const [test, setTest] = React.useState<Record<string, string>>({ amount: "Over $100", member: "Yes", reason: "Broken" })
  const [rows, setRows] = React.useState<RuleRow[]>([
    { id: "1", when: { reason: "Changed mind", amount: "Over $100" }, then: "Ask the desk", tone: "amber" },
    { id: "2", when: { reason: "Broken", member: "Yes" }, then: "Refund right away", tone: "green" },
    { id: "3", when: { amount: "Under $100" }, then: "Offer a voucher", tone: "blue" },
    { id: "4", when: {}, then: "Decline politely", tone: "gray" },
  ])
  return (
    <RuleTable
      className="max-w-3xl"
      columns={[
        { key: "reason", label: "Reason", options: ["Broken", "Late", "Changed mind"] },
        { key: "amount", label: "Amount", options: ["Under $100", "Over $100"] },
        { key: "member", label: "Member", options: ["Yes", "No"] },
      ]}
      rows={rows}
      test={test}
      onTestChange={setTest}
      onRowsChange={setRows}
    />
  )
}
