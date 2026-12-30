import { Clock, Pause } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { Panel, PanelHeader } from "@/components/swank/panel"

const jobs = [
  ["Sync the stock list", <Badge tone="blue" dot="live">Running</Badge>],
  ["Approve refunds", <Badge tone="amber" dot>Waiting for you</Badge>],
  ["Send weekly report", <Badge tone="green">Done</Badge>],
  ["Import old orders", <Badge tone="red">Failed</Badge>],
  ["Rebuild search", <Badge icon={<Clock />}>Tonight</Badge>],
  ["Clean up files", <Badge icon={<Pause />}>Paused</Badge>],
] as const

export default function Example() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Nightly jobs" action={<Badge appearance="outline" dot={false}>6 jobs</Badge>} />
      <ul className="border-t border-border/70 px-4 py-1.5 text-[13px]">
        {jobs.map(([name, badge]) => (
          <li key={name} className="flex h-9 items-center justify-between">
            {name}
            {badge}
          </li>
        ))}
      </ul>
    </Panel>
  )
}
