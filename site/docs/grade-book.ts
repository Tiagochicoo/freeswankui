import type { Doc } from "../doc-types"

export default {
  usage: `import { GradeBook } from "@/components/swank/grade-book"

<GradeBook students={students} tasks={tasks} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "GradeBook",
      props: [
        { name: "students", type: "GradeStudent[]", description: "Everyone in the class." },
        { name: "tasks", type: "GradeTask[]", description: "The tasks to show." },
        {
          name: "value",
          type: "Record<string, Record<string, number>>",
          description: "Marks by student id and task id, such as { ana: { essay: 17 } }.",
        },
        { name: "onValueChange", type: "(value: Record<string, Record<string, number>>) => void", description: "Called with the new value." },
        { name: "pass", type: "number", default: "0.5", description: "Averages below this share, from 0 to 1, are shown in red." },
        { name: "missingAsZero", type: "boolean", default: "false", description: "Counts missing work as zero instead of leaving it out." },
      ],
    },
  ],
} satisfies Doc
