import * as React from "react"

import { TaskSuggestions } from "@/components/swank/task-suggestions"

export default function Demo() {
  const [added, setAdded] = React.useState(["2"])
  return (
    <TaskSuggestions
      className="max-w-xs"
      added={added}
      onAdd={(ids) => setAdded([...added, ...ids])}
      onUndo={(id) => setAdded(added.filter((other) => other !== id))}
      tasks={[
        { id: "1", title: "Approve the quote for the gear", due: "11:30", urgent: true },
        { id: "2", title: "Split this week’s groups", due: "Today" },
        { id: "3", title: "Put a note on the ticket page" },
      ]}
    />
  )
}
