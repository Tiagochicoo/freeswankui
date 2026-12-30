import { Clock, Pause } from "lucide-react"

import { Badge } from "@/components/swank/badge"

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge appearance="outline" tone="green" dot="live">Online</Badge>
      <Badge tone="blue" dot="live">Running</Badge>
      <Badge appearance="outline" icon={<Clock />}>Tonight</Badge>
      <Badge icon={<Pause />}>Paused</Badge>
    </div>
  )
}
