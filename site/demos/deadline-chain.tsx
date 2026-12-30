import * as React from "react"

import { DeadlineChain, type PathTask } from "@/components/swank/deadline-chain"

export default function Demo() {
  const [tasks, setTasks] = React.useState<PathTask[]>([
    { id: "a", title: "Collect recordings", agent: "Finch", time: 15 },
    { id: "b", title: "Transcribe interviews", agent: "Echo", time: 40, after: ["a"] },
    { id: "c", title: "Pick cover art", agent: "Fern", time: 20, after: ["a"] },
    { id: "d", title: "Write show notes", agent: "Nib", time: 25, after: ["b"] },
    { id: "e", title: "Mix the episode", agent: "Moss", time: 30, after: ["a"] },
    { id: "f", title: "Publish", agent: "Baton", time: 10, after: ["c", "d", "e"] },
  ])
  return (
    <DeadlineChain
      className="max-w-3xl"
      tasks={tasks}
      onTimeChange={(id, time) => setTasks(tasks.map((task) => (task.id === id ? { ...task, time } : task)))}
    />
  )
}
