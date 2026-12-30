import { TickTimeline } from "@/components/swank/tick-timeline"

export default function Demo() {
  return (
    <div className="w-full max-w-xs rounded-2xl bg-card p-4 text-[13px] ring-1 ring-border">
      <p className="mb-3">
        <span className="text-2xl font-medium text-red-600 dark:text-red-400">+4</span>{" "}
        <span className="text-muted-foreground">days over target</span>
      </p>
      <TickTimeline
        label="Silo Nine"
        total={36}
        marker={22}
        phases={[
          { label: "Fit-out", length: 5, tone: "soft" },
          { label: "Idle", length: 9, tone: "quiet" },
          { label: "Walls", length: 8, tone: "solid" },
          { label: "Over", length: 4, tone: "late" },
        ]}
      />
      <p className="mt-2.5 flex justify-between">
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
