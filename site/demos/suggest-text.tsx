import { Bell } from "lucide-react"

import { SuggestText } from "@/components/swank/suggest-text"

const lines = [
  { typed: "Remind me to call", suggestion: " the bank on Monday" },
  { typed: "Split the bill", suggestion: " between the four of us" },
]

export default function Demo() {
  return (
    <section className="w-full max-w-xl rounded-2xl bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-20px_rgb(0_0_0/0.18)] ring-1 ring-border sm:p-8">
      <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground"><Bell aria-hidden className="size-4" />New note</p>
      <SuggestText lines={lines} className="mt-5 w-full text-3xl leading-[1.2] font-semibold tracking-[-0.04em] sm:text-[40px]" />
      <p className="mt-6 border-t border-border pt-4 text-[13px] text-muted-foreground">It learns from what you accept, and only on this device.</p>
    </section>
  )
}
