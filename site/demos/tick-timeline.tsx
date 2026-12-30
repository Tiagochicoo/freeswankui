import { TickTimeline } from "@/components/swank/tick-timeline"

export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="font-medium">Silo Nine</h3>
          <p className="text-muted-foreground">Cologne, wall crew</p>
        </div>
        <span className="text-xs text-muted-foreground">Idle for 9 days</span>
      </div>
      <p className="mb-3">
        <span className="text-[26px] font-semibold tracking-[-0.03em] text-red-600 dark:text-red-400">+4</span>{" "}
        <span className="text-muted-foreground">days over target</span>
      </p>
      <TickTimeline
        label="Silo Nine"
        legend
        total={36}
        marker={22}
        phases={[
          { label: "Fit-out", length: 5, tone: "soft" },
          { label: "Idle", length: 9, tone: "quiet" },
          { label: "Walls", length: 8, tone: "solid" },
          { label: "Over", length: 4, tone: "late" },
        ]}
      />
      <p className="mt-4 flex justify-between border-t border-border/70 pt-3">
        <span>
          <span className="text-muted-foreground">Target</span> January 21
        </span>
        <span>
          <span className="text-muted-foreground">Likely</span> January 25
        </span>
      </p>
    </div>
  )
}
