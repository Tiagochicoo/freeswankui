import { BadgeCheck, CreditCard, FileText, Landmark, PiggyBank, Receipt, ScrollText, ShieldCheck, Users, Wallet } from "lucide-react"

import { Marquee } from "@/components/swank/marquee"

const first = [["Invoices", FileText], ["Payroll", Users], ["Expenses", Receipt], ["Cards", CreditCard], ["Savings", PiggyBank]] as const
const second = [["Approvals", BadgeCheck], ["Budgets", Wallet], ["Tax", Landmark], ["Audit trail", ScrollText], ["Limits", ShieldCheck]] as const
const chip = "flex items-center gap-2.5 rounded-xl bg-card py-2.5 pr-4 pl-3 text-[15px] font-medium tracking-[-0.01em] shadow-[0_1px_2px_rgb(0_0_0/0.05),0_4px_12px_-4px_rgb(0_0_0/0.08)] ring-1 ring-border [&_svg]:size-4.5"

export default function Demo() {
  return (
    <section className="w-full py-6 text-center">
      <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">All your money work</h2>
      <p className="mt-3 text-[15px] text-muted-foreground">Ten tools that know about each other.</p>
      <div className="mt-8 space-y-3">
        <Marquee className="gap-3">{first.map(([name, Icon]) => <span key={name} className={chip}><Icon aria-hidden className="text-indigo-500" />{name}</span>)}</Marquee>
        <Marquee reverse speed={38} className="gap-3">{second.map(([name, Icon]) => <span key={name} className={chip}><Icon aria-hidden className="text-emerald-500" />{name}</span>)}</Marquee>
      </div>
    </section>
  )
}
