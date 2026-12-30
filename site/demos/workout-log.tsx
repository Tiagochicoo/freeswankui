import * as React from "react"

import { type Exercise, WorkoutLog } from "@/components/swank/workout-log"

export default function Demo() {
  const [log, setLog] = React.useState<Exercise[]>([
    {
      id: "squat",
      name: "Back squat",
      rest: 120,
      sets: [
        { weight: 80, reps: 8, done: true },
        { weight: 85, reps: 6 },
        { weight: 85, reps: 6 },
      ],
      before: [
        { weight: 80, reps: 8 },
        { weight: 82.5, reps: 6 },
        { weight: 82.5, reps: 5 },
      ],
    },
    {
      id: "row",
      name: "Bent-over row",
      rest: 60,
      sets: [
        { weight: 50, reps: 10 },
        { weight: 50, reps: 10 },
      ],
      before: [
        { weight: 50, reps: 10 },
        { weight: 50, reps: 10 },
      ],
    },
  ])
  const [over, setOver] = React.useState(false)
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <WorkoutLog value={log} onValueChange={setLog} onFinish={() => setOver(true)} />
      <p role="status" className="text-center text-xs text-muted-foreground not-empty:mt-3">
        {over && "Saved. Well done!"}
      </p>
    </div>
  )
}
