import type { Doc } from "../doc-types"

export default {
  usage: `import { WorkoutLog } from "@/components/swank/workout-log"

<WorkoutLog value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "WorkoutLog",
      props: [
        { name: "value", type: "Exercise[]", description: "In the order you do them." },
        { name: "onValueChange", type: "(value: Exercise[]) => void", description: "Called with the new value." },
        { name: "unit", type: "string", default: '"kg"', description: 'Such as "kg" or "lb".' },
      ],
    },
  ],
} satisfies Doc
