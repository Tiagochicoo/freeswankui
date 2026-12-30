import * as React from "react"

import { type ContextPart, ContextWindow } from "@/components/swank/context-window"

export default function Demo() {
  const [parts, setParts] = React.useState<ContextPart[]>([
    { id: "1", label: "Instructions", tokens: 9000 },
    { id: "2", label: "Tools", tokens: 14000 },
    { id: "3", label: "catalogue.pdf", tokens: 38000, removable: true },
    { id: "4", label: "Conversation", tokens: 74000 },
  ])
  return (
    <ContextWindow
      className="w-full max-w-xs"
      limit={200000}
      parts={parts}
      onRemove={(id) => setParts(parts.filter((part) => part.id !== id))}
      onCompact={() => setParts(parts.map((part) => (part.id === "4" ? { ...part, tokens: 12000 } : part)))}
    />
  )
}
