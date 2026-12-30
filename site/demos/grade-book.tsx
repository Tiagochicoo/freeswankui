import * as React from "react"

import { GradeBook, type GradeTask } from "@/components/swank/grade-book"

const students = ["Ana Beck", "Idris Kaplan", "Leela Varma", "Mina Okoye", "Romy Keller", "Ryo Tanabe", "Tom Reed"].map((name) => ({
  id: name.split(" ")[0].toLowerCase(),
  name,
}))
const tasks: GradeTask[] = [
  { id: "quiz", name: "Quiz 1", max: 10, weight: 1 },
  { id: "essay", name: "Essay", max: 20, weight: 3 },
  { id: "lab", name: "Lab work", max: 20, weight: 2 },
  { id: "exam", name: "Exam", max: 50, weight: 4 },
]

export default function Demo() {
  const [marks, setMarks] = React.useState<Record<string, Record<string, number>>>({
    ana: { quiz: 9, essay: 17, lab: 18, exam: 44 },
    idris: { quiz: 6, essay: 12, exam: 31 },
    leela: { quiz: 10, essay: 18.5, lab: 19, exam: 47 },
    mina: { quiz: 7, essay: 15, lab: 16, exam: 36 },
    romy: { quiz: 4, essay: 9, lab: 11, exam: 19 },
    ryo: { quiz: 8, lab: 15, exam: 39 },
    tom: { quiz: 5, essay: 14, lab: 13, exam: 28 },
  })
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <GradeBook students={students} tasks={tasks} value={marks} onValueChange={setMarks} />
    </div>
  )
}
