import { Marquee } from "@/components/swank/marquee"

const first = ["Invoices", "Payroll", "Expenses", "Cards", "Reports"]
const second = ["Approvals", "Budgets", "Tax", "Audit trail", "Exports"]

export default function Demo() {
  return (
    <div className="w-full max-w-2xl space-y-3">
      <Marquee className="gap-3">{first.map((word) => <span key={word} className="rounded-full bg-muted px-4 py-2 text-sm font-medium">{word}</span>)}</Marquee>
      <Marquee reverse className="gap-3">{second.map((word) => <span key={word} className="rounded-full px-4 py-2 text-sm font-medium ring-1 ring-border">{word}</span>)}</Marquee>
    </div>
  )
}
