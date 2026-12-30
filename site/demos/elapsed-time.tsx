import * as React from "react"

import { AgentMark } from "@/components/swank/agent-mark"
import { SwankButton } from "@/components/swank/button"
import { ElapsedTime } from "@/components/swank/elapsed-time"
import { ShimmerText } from "@/components/swank/shimmer-text"

export default function Demo() {
  const [running, setRunning] = React.useState(true)
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-card py-2 pr-2 pl-4 text-[13px] shadow-xs ring-1 ring-border/70">
      <AgentMark name="Finch" working={running} />
      <span>{running ? <ShimmerText>Reading invoices</ShimmerText> : "Paused"}</span>
      <ElapsedTime running={running} from={52} className="w-10 text-right text-muted-foreground" />
      <SwankButton size="sm" onClick={() => setRunning(!running)}>
        {running ? "Pause" : "Resume"}
      </SwankButton>
    </div>
  )
}
