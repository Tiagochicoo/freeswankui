import * as React from "react"

import { Badge } from "@/components/swank/badge"
import { Gauge } from "@/components/swank/gauge"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"
import { SegmentedControl } from "@/components/swank/segmented-control"

const scores = { Chat: [82, 4], Email: [64, -3], Phone: [38, -9] } as const
export default function Demo() {
  const [channel, setChannel] = React.useState<keyof typeof scores>("Chat")
  const [score, change] = scores[channel]
  return (
    <Panel className="w-full max-w-sm">
      <PanelHeader
        title="Customer happiness"
        description="1,204 answers this month"
        action={
          <Badge tone={change > 0 ? "green" : "red"}>
            {change > 0 ? "+" : ""}
            {change} pts
          </Badge>
        }
      />
      <div className="flex justify-center px-4 pt-2 pb-6">
        <Gauge
          label="Customer happiness"
          value={score}
          target={75}
          caption="Goal 75"
          bands={[
            { to: 50, label: "Poor", tone: "red" },
            { to: 70, label: "Fair", tone: "amber" },
            { to: 100, label: "Good", tone: "green" },
          ]}
        />
      </div>
      <PanelFooter>
        Channel
        <SegmentedControl label="Channel" options={["Chat", "Email", "Phone"]} value={channel} onValueChange={setChannel} />
      </PanelFooter>
    </Panel>
  )
}
