import * as React from "react"

import { type LoanPlan, LoanPlanner } from "@/components/swank/loan-planner"

export default function Demo() {
  const [plan, setPlan] = React.useState<LoanPlan>({ price: 420000, deposit: 84000, rate: 4.35, years: 30, extra: 200 })
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <LoanPlanner value={plan} onValueChange={setPlan} startYear={2027} />
    </div>
  )
}
