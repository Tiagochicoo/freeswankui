import type { Doc } from "../doc-types"

export default {
  usage: `import { HabitWeek } from "@/components/swank/habit-week"

<HabitWeek habits={habits} onHabitsChange={onHabitsChange} today={today} />`,
  api: [
    {
      component: "HabitWeek",
      props: [
        { name: "habits", type: "Habit[]", description: "Required." },
        { name: "onHabitsChange", type: "(habits: Habit[]) => void", description: "Required." },
        { name: "today", type: "number", description: "Today's place in the week, where Monday is 0. Later days can't be ticked." },
        { name: "title", type: "string", default: '"This week"', description: "The heading." },
      ],
    },
  ],
} satisfies Doc
