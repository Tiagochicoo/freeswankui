import * as React from "react"
import { Copy, Trash2 } from "lucide-react"

import { Panel } from "@/components/swank/panel"
import { type Subtask, TaskCard } from "@/components/swank/task-card"

export default function Demo() {
  const [tasks, setTasks] = React.useState<Subtask[]>([
    { id: "1", label: "Weld the frame", done: true },
    { id: "2", label: "Cut the steps", done: true },
    { id: "3", label: "Fix the railing", done: false },
  ])
  return (
    <Panel className="w-full max-w-72 p-3">
      <TaskCard
        title="Build the lighthouse stairs"
        description="They have to hold two actors and fit through the side door."
        state="In progress"
        priority="High"
        due="January 13"
        people={["Saskia Moon", "Jonah Pike"]}
        comments={8}
        files={2}
        subtasks={tasks}
        onSubtask={(id, done) => setTasks(tasks.map((task) => (task.id === id ? { ...task, done } : task)))}
        menu={[
          { label: "Duplicate", icon: <Copy /> },
          { label: "Delete", icon: <Trash2 />, danger: true },
        ]}
      />
    </Panel>
  )
}
