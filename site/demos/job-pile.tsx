import * as React from "react"

import { JobPile } from "@/components/swank/job-pile"

export default function Demo() {
  const [tasks, setTasks] = React.useState([
    { id: "1", title: "Answer Julia about the apron", minutes: 2 },
    { id: "2", title: "Sort 14 returns", minutes: 8 },
    { id: "3", title: "Update the size guide", minutes: 5 },
    { id: "4", title: "Ask the mill for prices", minutes: 12 },
  ])
  return (
    <div className="min-h-70 w-full max-w-md">
      <JobPile defaultOpen agent="Baton" tasks={tasks} onTasksChange={setTasks} />
    </div>
  )
}
