import { CheckCheck, Flag, Inbox, Layers } from "lucide-react"

import { PileUp } from "@/components/swank/pile-up"

const steps = [
  { title: "Collect", text: "Drop in receipts from anywhere.", icon: Inbox, tint: "bg-[#e4effb] dark:bg-[#15283d]", ink: "bg-[#1c6fc4]", rows: [["Rail ticket", "$48.00"], ["Desk lamp", "$72.50"], ["Team lunch", "$116.20"]] },
  { title: "Sort", text: "Each one lands in the right month.", icon: Layers, tint: "bg-[#ece8fb] dark:bg-[#251f3f]", ink: "bg-[#6741d9]", rows: [["October", "38"], ["November", "41"], ["December", "27"]] },
  { title: "Check", text: "Odd amounts are flagged for you.", icon: Flag, tint: "bg-[#fbe8e6] dark:bg-[#3b1d1c]", ink: "bg-[#c92a2a]", rows: [["Paid twice", "$72.50"], ["No date", "$9.90"], ["Over limit", "$640.00"]] },
  { title: "Close", text: "The month is done before lunch.", icon: CheckCheck, tint: "bg-[#e2f3ea] dark:bg-[#143226]", ink: "bg-[#1a7f56]", rows: [["Receipts", "106"], ["Open", "0"], ["Total", "$8,214.60"]] },
]

export default function Demo() {
  return (
    <div tabIndex={0} aria-label="Steps" role="region" className="h-88 w-full max-w-lg overflow-y-auto rounded-2xl bg-muted/40 p-5 ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <PileUp top={8}>
        {steps.map(({ icon: Icon, ...step }, i) => (
          <section key={step.title} className={`flex h-56 items-stretch gap-4 rounded-2xl p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.5),0_-1px_0_rgb(0_0_0/0.05),0_-10px_24px_-14px_rgb(0_0_0/0.3)] ring-1 ring-black/5 dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_-12px_24px_-10px_black] ${step.tint}`}>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className={`flex size-10 items-center justify-center rounded-xl text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)] ${step.ink}`}><Icon aria-hidden className="size-5" /></span>
              <p className="mt-auto text-sm text-foreground/70 tabular-nums">Step {i + 1}</p>
              <h3 className="text-3xl leading-tight font-semibold tracking-tight">{step.title}</h3>
              <p className="mt-1 text-sm text-foreground/75">{step.text}</p>
            </div>
            <dl className="w-44 self-center rounded-xl bg-card px-3.5 py-1.5 text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.1),0_12px_20px_-12px_rgb(0_0_0/0.3)] max-sm:hidden">
              {step.rows.map(([name, value]) => (
                <div key={name} className="flex justify-between gap-2 border-b border-border py-2 last:border-0"><dt className="text-muted-foreground">{name}</dt><dd className="font-medium tabular-nums">{value}</dd></div>
              ))}
            </dl>
          </section>
        ))}
      </PileUp>
      <div className="h-20" />
    </div>
  )
}
