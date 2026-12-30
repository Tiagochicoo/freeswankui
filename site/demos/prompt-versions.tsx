import * as React from "react"

import { PromptVersions, type PromptNode } from "@/components/swank/prompt-versions"

export default function Demo() {
  const [nodes, setNodes] = React.useState<PromptNode[]>([
    { id: "1", text: "Plan a bakery opening day" },
    { id: "2", text: "Keep it under $500", parent: "1" },
    { id: "3", text: "Make a list of guests", parent: "2" },
    { id: "4", text: "Make it a small breakfast instead", parent: "1" },
    { id: "5", text: "Write the invitation", parent: "4" },
  ])
  const [active, setActive] = React.useState("5")
  return (
    <PromptVersions
      className="max-w-sm"
      nodes={nodes}
      active={active}
      onChange={(next, id) => {
        setNodes(next)
        setActive(id)
      }}
    />
  )
}
