import { Clock, Pause } from "lucide-react"

import { StatusPill } from "@/components/swank/status-pill"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <StatusPill tone="success" live>Online</StatusPill>
      <StatusPill tone="info" appearance="tint" live>Running</StatusPill>
      <StatusPill icon={<Clock />}>Tonight</StatusPill>
      <StatusPill appearance="tint" icon={<Pause />}>Paused</StatusPill>
    </div>
  )
}
