import * as React from "react"
import { Pause, Play } from "lucide-react"

import { AgentMark } from "@/components/swank/agent-mark"
import { ElapsedTime } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { ShimmerText } from "@/components/swank/shimmer-text"

const jobs = [
  { agent: "Finch", text: "Reading invoices", from: 252 },
  { agent: "Nib", text: "Writing the reminder", from: 38 },
  { agent: "Tally", text: "Matching payments", from: 4105 },
]

export default function Demo() {
  const [paused, setPaused] = React.useState(["Tally"])
  return (
    <ul className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      {jobs.map(({ agent, text, from }) => {
        const running = !paused.includes(agent)
        return (
          <li key={agent} className="flex h-15 items-center gap-3 pr-3 pl-4">
            <AgentMark tile name={agent} working={running} />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{running ? <ShimmerText>{text}</ShimmerText> : text}</span>
              <span className="block text-xs text-muted-foreground">{running ? agent : `${agent}, paused`}</span>
            </span>
            <ElapsedTime running={running} from={from} className={running ? "text-base font-medium" : "text-base text-muted-foreground"} />
            <IconButton
              label={running ? `Pause ${agent}` : `Resume ${agent}`}
              onClick={() => setPaused(running ? [...paused, agent] : paused.filter((name) => name !== agent))}
            >
              {running ? <Pause /> : <Play />}
            </IconButton>
          </li>
        )
      })}
    </ul>
  )
}
