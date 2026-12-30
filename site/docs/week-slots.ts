import type { Doc } from "../doc-types"

export default {
  usage: `import { WeekSlots } from "@/components/swank/week-slots"

<WeekSlots
  limit={10}
  tasks={[
    { id: "1", title: "Rewrite the size guide", size: 16 },
    { id: "2", title: "Read 400 reviews", size: 9 },
  ]}
/>`,
  api: [
    {
      component: "WeekSlots",
      props: [
        { name: "tasks", type: "ScheduledTask[]", description: "The jobs, in any order. The largest are placed first, and one that fits nowhere whole is split over several slots." },
        { name: "days", type: "string[]", default: `["Mon", "Tue", "Wed", "Thu", "Fri"]`, description: "The columns." },
        { name: "sessions", type: "number", default: "2", description: "Slots per day." },
        { name: "limit", type: "number", description: "Units of work one slot can hold." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "ScheduledTask",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What the job is called." },
        { name: "size", type: "number", description: "Units of work it needs." },
        { name: "tone", type: "Tone", description: "Its color." },
      ],
    },
  ],
} satisfies Doc
