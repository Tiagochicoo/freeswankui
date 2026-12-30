import * as React from "react"

import { AvatarStack } from "@/components/swank/avatar"
import { Card } from "@/components/swank/card"
import { StatusPill } from "@/components/swank/status-pill"
import { TickProgress } from "@/components/swank/tick-progress"

export default function Demo() {
  const [selected, setSelected] = React.useState(false)
  return (
    <Card
      className="w-full max-w-xs"
      title="Website refresh"
      description="New pricing and docs pages"
      selected={selected}
      onOpen={() => setSelected(!selected)}
      action={<StatusPill tone="info">In review</StatusPill>}
      footer={
        <>
          <AvatarStack names={["Ana Beck", "Idris Kaplan"]} />
          <span className="ml-auto">Due Friday</span>
        </>
      }
    >
      <TickProgress value={70} label="Progress" />
    </Card>
  )
}
