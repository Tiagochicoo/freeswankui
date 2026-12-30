import * as React from "react"

import { StatusPill } from "@/components/swank/status-pill"

export default function Demo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(["success", "warning", "danger", "info", "neutral"] as const).map((tone) => (
        <React.Fragment key={tone}>
          <StatusPill tone={tone} className="capitalize">{tone}</StatusPill>
          <StatusPill tone={tone} appearance="tint" className="capitalize">{tone}</StatusPill>
        </React.Fragment>
      ))}
    </div>
  )
}
