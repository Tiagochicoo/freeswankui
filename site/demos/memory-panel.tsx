import * as React from "react"

import { type MemoryItem, MemoryPanel } from "@/components/swank/memory-panel"

export default function Demo() {
  const [on, setOn] = React.useState(true)
  const [memories, setMemories] = React.useState<MemoryItem[]>([
    { id: "1", text: "Runs a bakery with six people", group: "Work" },
    { id: "2", text: "Prefers short answers with numbers", group: "Style" },
    { id: "3", text: "Closes the shop on Mondays", group: "Work" },
    { id: "4", text: "Is learning Portuguese", group: "Personal", paused: true },
  ])
  return <MemoryPanel className="max-w-md" memories={memories} onChange={setMemories} enabled={on} onEnabledChange={setOn} />
}
