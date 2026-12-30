import { TickProgress } from "@/components/swank/tick-progress"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-5 shadow-xs ring-1 ring-border/70">
      <div className="mb-3 flex items-baseline justify-between"><span className="text-[26px] leading-8 font-medium tracking-[-0.03em] tabular-nums">64<span className="text-muted-foreground/70">%</span></span><span className="text-[13px] text-muted-foreground">16 of 25 files</span></div>
      <TickProgress value={64} label="Upload" />
    </div>
  )
}
