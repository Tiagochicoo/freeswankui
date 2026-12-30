import type { Doc } from "../doc-types"

export default {
  usage: `import { MorningReport } from "@/components/swank/morning-report"

<MorningReport
  title="Last night"
  activity={[
    { hour: "21:00", count: 4 },
    { hour: "22:00", count: 9 },
    { hour: "23:00", count: 22 },
  ]}
  items={[
    { id: "1", agent: "Baton", title: "Refund $86.40?", column: "Needs you", action: "Approve" },
    { id: "2", agent: "Tally", title: "Matched 88 payments", column: "Done" },
  ]}
  onAction={(id) => approve(id)}
/>`,
  api: [
    {
      component: "MorningReport",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "activity", type: "{ hour: string; count: number }[]", description: "How much happened in each hour, oldest first. The total and the busiest hour stand beside the title." },
        { name: "items", type: "RecapItem[]", description: "The results of the night. What needs the person comes first, then what failed. The rest goes in a list of finished work." },
        { name: "onAction", type: "(id: string) => void", description: "Runs with the id when a button is pressed. The item then leaves the list." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RecapItem",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "title", type: "string", description: "What happened or what is asked." },
        { name: "column", type: `"Needs you" | "Failed" | "Done"`, description: "Where it goes." },
        { name: "action", type: "string", description: "The words on its button, for items that are not done. Optional." },
      ],
    },
  ],
} satisfies Doc
