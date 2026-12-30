import { Clock, Pause } from "lucide-react"

import { Panel, PanelHeader } from "@/components/swank/panel"
import { StatusPill } from "@/components/swank/status-pill"

export default function Demo() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader title="Nightly jobs" action={<StatusPill>6 jobs</StatusPill>} />
      <ul className="space-y-3 border-t border-border/70 p-4 text-[13px]">
        <li className="flex justify-between">Sync the stock list<StatusPill tone="info" appearance="tint" live>Running</StatusPill></li>
        <li className="flex justify-between">Approve refunds<StatusPill tone="warning" appearance="tint">Waiting for you</StatusPill></li>
        <li className="flex justify-between">Send weekly report<StatusPill tone="success" appearance="tint">Done</StatusPill></li>
        <li className="flex justify-between">Import old orders<StatusPill tone="danger" appearance="tint">Failed</StatusPill></li>
        <li className="flex justify-between">Rebuild search<StatusPill appearance="tint" icon={<Clock />}>Tonight</StatusPill></li>
        <li className="flex justify-between">Clean up files<StatusPill appearance="tint" icon={<Pause />}>Paused</StatusPill></li>
      </ul>
    </Panel>
  )
}
