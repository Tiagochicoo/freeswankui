import * as React from "react"
import { Check } from "lucide-react"

import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

const steps = [
  ["Searching the archive", "Searched the archive", "218 letters"],
  ["Reading what fits", "Read what fits", "9 letters"],
  ["Writing a short answer", "Wrote a short answer", "120 words"],
]

export default function Demo() {
  const [at, setAt] = React.useState(0)
  React.useEffect(() => {
    const timer = setTimeout(() => setAt((at + 1) % 4), at === 3 ? 3200 : 2600)
    return () => clearTimeout(timer)
  }, [at])
  return (
    <div className="w-full max-w-sm">
      <ShimmerText active={at < 3} className="text-2xl font-semibold tracking-[-0.03em]">
        {at < 3 ? steps[at][0] : "Done in 8 seconds"}
      </ShimmerText>
      <ul className="mt-5 text-[13px]">
        {steps.map(([doing, done, note], i) => (
          <li key={doing} className={cn("flex h-9 items-center gap-2.5 border-t border-border/60 transition-colors", i > at && "text-muted-foreground")}>
            <span className={cn("flex size-4 items-center justify-center rounded-full", i < at ? "bg-emerald-600 text-white" : "ring-1 ring-foreground/20 ring-inset")}>
              {i < at && <Check aria-hidden strokeWidth={3} className="size-2.5" />}
            </span>
            <ShimmerText active={i === at}>{i < at ? done : doing}</ShimmerText>
            {i < at && <span className="ml-auto text-xs text-muted-foreground tabular-nums">{note}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}
