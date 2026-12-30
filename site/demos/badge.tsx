import { Check, Sparkles, X } from "lucide-react"

import { Badge, CountBadge } from "@/components/swank/badge"
import { Panel, PanelHeader } from "@/components/swank/panel"

const invoices = [
  {
    id: "INV-2041",
    who: "Mina Okoye",
    amount: "$1,280.00",
    badge: (
      <Badge tone="green">
        <Check />
        Paid
      </Badge>
    ),
  },
  {
    id: "INV-2042",
    who: "Tom Reed",
    amount: "$640.00",
    badge: (
      <Badge tone="amber" dot>
        Waiting
      </Badge>
    ),
  },
  {
    id: "INV-2043",
    who: "Leela Varma",
    amount: "$2,115.00",
    badge: (
      <Badge tone="blue" dot="live">
        Sending
      </Badge>
    ),
  },
  {
    id: "INV-2044",
    who: "Carla Pinto",
    amount: "$89.00",
    badge: (
      <Badge tone="red">
        <X />
        Failed
      </Badge>
    ),
  },
  { id: "INV-2045", who: "Ryo Tanabe", amount: "$430.00", badge: <Badge>Draft</Badge> },
]

export default function Demo() {
  return (
    <Panel className="w-full max-w-md">
      <PanelHeader
        title={
          <span className="flex items-center gap-2">
            Invoices
            <CountBadge count={5} label="need a look" />
          </span>
        }
        action={
          <Badge tone="violet">
            <Sparkles />
            New
          </Badge>
        }
      />
      <ul className="border-t border-border/70 px-4 text-[13px]">
        {invoices.map((invoice) => (
          <li key={invoice.id} className="flex h-11 items-center gap-3 border-b border-border/50 last:border-0">
            <span className="w-20 text-muted-foreground tabular-nums">{invoice.id}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{invoice.who}</span>
            <span className="tabular-nums max-sm:hidden">{invoice.amount}</span>
            <span className="flex w-20 justify-end">{invoice.badge}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
