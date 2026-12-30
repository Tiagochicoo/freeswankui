import { Headset } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"
import { Badge } from "@/components/swank/badge"

export default function Demo() {
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader
        icon={<Headset />}
        title="Help desk"
        description="Sorts new requests by topic"
        action={
          <Badge appearance="outline" tone="green" dot="live">
            On
          </Badge>
        }
      />
      <dl className="grid grid-cols-3 px-4 pb-4 text-[13px]">
        {[
          ["Requests", "142"],
          ["Solved", "96%"],
          ["Reply time", "4 min"],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-lg font-medium tracking-[-0.02em] tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <PanelFooter>
        Updated 2 min ago<SwankButton size="sm">Open</SwankButton>
      </PanelFooter>
    </Panel>
  )
}
