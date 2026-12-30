import * as React from "react"

import { ProjectCard, type ProjectState, type ProjectTask } from "@/components/swank/project-card"

export default function Demo() {
  const [status, setStatus] = React.useState<ProjectState>("On track")
  const [tasks, setTasks] = React.useState<ProjectTask[]>([
    { id: "1", label: "Write the announcement", who: "Ana Beck", done: true },
    { id: "2", label: "Record a short demo", who: "Ryo Tanabe", done: true },
    { id: "3", label: "Update the help pages", who: "Leela Varma" },
    { id: "4", label: "Email existing customers", who: "Ana Beck" },
  ])
  return (
    <ProjectCard
      defaultOpen
      className="max-w-sm"
      name="Shared folders launch"
      due="January 14"
      status={status}
      onStatusChange={setStatus}
      tasks={tasks}
      onToggle={(id) => setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)))}
    />
  )
}
