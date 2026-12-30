"use client"

import * as React from "react"
import { RotateCw, Sparkles } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { cn } from "@/lib/utils"

export type SummaryCardProps = {
  title?: string
  children: string
  /** What it was made from, such as "6 messages". */
  from?: string
  /** Called for a new version. The card shows it is working until the promise ends. */
  onRefresh?: () => Promise<void>
  className?: string
}

export function SummaryCard({ title = "Summary", children, from, onRefresh, className }: SummaryCardProps) {
  const [busy, setBusy] = React.useState(false)
  return (
    <section aria-busy={busy} className={cn("w-full rounded-2xl bg-brand-500/6 p-4 text-[13px] ring-1 ring-brand-500/20", className)}>
      <header className="flex h-6 items-center gap-2 font-medium text-brand-800 dark:text-brand-300">
        <Sparkles aria-hidden className="size-3.5" />
        {busy ? <ShimmerText>Reading again</ShimmerText> : title}
        {onRefresh && (
          <SwankButton
            variant="ghost"
            size="icon-sm"
            aria-label="Write it again"
            disabled={busy}
            className="-mr-1.5 ml-auto"
            onClick={async () => {
              setBusy(true)
              try {
                await onRefresh()
              } finally {
                setBusy(false)
              }
            }}
          >
            <RotateCw className={cn(busy && "animate-spin motion-reduce:animate-none")} />
          </SwankButton>
        )}
      </header>
      <p className={cn("mt-1.5 leading-[1.4rem] text-foreground/85 transition-opacity", busy && "opacity-40")}>{children}</p>
      {from && <p className="mt-2.5 text-xs text-muted-foreground">From {from}</p>}
    </section>
  )
}
