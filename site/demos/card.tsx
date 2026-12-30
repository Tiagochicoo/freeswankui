import * as React from "react"

import { AvatarStack } from "@/components/swank/avatar"
import { Card } from "@/components/swank/card"
import { Badge } from "@/components/swank/badge"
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
      action={
        <Badge appearance="outline" tone="blue">
          In review
        </Badge>
      }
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
