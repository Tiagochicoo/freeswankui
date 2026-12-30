import * as React from "react"

import { type BackgroundTask, RunningNow, RunningTasks } from "@/components/swank/running-now"

export default function Demo() {
  const [tasks, setTasks] = React.useState<BackgroundTask[]>([
    { id: "1", agent: "Scout", title: "Compare suppliers", step: "Reading page 4 of 9", state: "running" },
    { id: "2", agent: "Quill", title: "Spring newsletter", step: "Which photo should lead?", state: "waiting" },
    { id: "3", agent: "Tally", title: "Match payments", step: "61 of 88 matched", state: "running" },
  ])
  const pause = (id: string, paused: boolean) =>
    setTasks(tasks.map((task) => (task.id === id ? { ...task, state: paused ? "paused" : "running" } : task)))
  return (
    <div className="flex flex-col items-center gap-4">
      <RunningNow tasks={tasks} onPause={pause} />
      <div className="rounded-2xl bg-card p-1.5 shadow-lg ring-1 ring-border/70">
        <RunningTasks
          tasks={tasks}
          onPause={pause}
          onOpen={(id) => setTasks(tasks.map((task) => (task.id === id ? { ...task, state: "running", step: "Adding the photo" } : task)))}
        />
      </div>
    </div>
  )
}
