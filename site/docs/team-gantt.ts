import type { Doc } from "../doc-types"

export default {
  usage: `import { TeamGantt } from "@/components/swank/team-gantt"

<TeamGantt
  weeks={16}
  now={5.4}
  labels={[
    { label: "January", week: 0 },
    { label: "February", week: 4.4 },
  ]}
  groups={[
    {
      name: "Shop",
      items: [{ id: "1", title: "New checkout", agent: "Tally", start: 3, end: 9, progress: 0.35, late: 2 }],
    },
  ]}
/>`,
  api: [
    {
      component: "TeamGantt",
      props: [
        { name: "groups", type: "{ name: string; items: RoadmapItem[] }[]", description: "The teams, each with its work." },
        { name: "weeks", type: "number", description: "How many weeks the plan covers." },
        { name: "now", type: "number", description: "Where the line for today stands, in weeks from the start." },
        { name: "labels", type: "{ label: string; week: number }[]", description: "Month names and the week each one starts." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RoadmapItem",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What is being made." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "start", type: "number", description: "Weeks from the start." },
        { name: "end", type: "number", description: "Week it should be finished." },
        { name: "progress", type: "number", description: "How much is done, 0 to 1." },
        { name: "late", type: "number", description: "Extra weeks it will take, drawn after the end of the bar. Optional." },
      ],
    },
  ],
} satisfies Doc
