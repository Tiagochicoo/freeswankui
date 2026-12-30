import * as React from "react"

import { DelegateBoard, type DelegateTask } from "@/components/swank/delegate-board"

export default function Demo() {
  const [tasks, setTasks] = React.useState<DelegateTask[]>([
    { id: "1", title: "Translate the trail guide", tag: "Two languages", tone: "violet" },
    { id: "2", title: "Check hut availability", tag: "Due today", tone: "red" },
    { id: "3", title: "Sort 240 summit photos", tag: "Any time", tone: "gray" },
    { id: "4", title: "Reply to the ranger office", tag: "Due today", tone: "red", agent: "Relay" },
    { id: "5", title: "Compare bus timetables", tag: "This week", tone: "blue", agent: "Scout" },
    { id: "6", title: "Update the gear list", tag: "This week", tone: "blue", agent: "Scout" },
  ])
  return (
    <DelegateBoard
      className="max-w-3xl"
      tasks={tasks}
      onAssign={(id, agent) => setTasks(tasks.map((task) => (task.id === id ? { ...task, agent } : task)))}
      agents={[
        { name: "Scout", job: "Looks things up", capacity: 3 },
        { name: "Quill", job: "Writes and translates", capacity: 2 },
        { name: "Relay", job: "Handles messages", capacity: 1 },
      ]}
    />
  )
}
