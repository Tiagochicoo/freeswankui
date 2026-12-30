import { Check, Sparkles } from "lucide-react"

import { Badge, CountBadge } from "@/components/swank/badge"

export default function Demo() {
  return (
    <div className="flex max-w-xs flex-wrap items-center justify-center gap-2">
      <Badge>Draft</Badge>
      <Badge tone="blue" dot="live">
        Running
      </Badge>
      <Badge tone="green">
        <Check />
        Paid
      </Badge>
      <Badge tone="amber" dot>
        Waiting
      </Badge>
      <Badge tone="red">Failed</Badge>
      <Badge tone="violet">
        <Sparkles />
        New
      </Badge>
      <CountBadge count={8} label="unread" />
      <CountBadge count={140} label="unread" />
    </div>
  )
}
