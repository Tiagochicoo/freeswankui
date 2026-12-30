import type { Doc } from "../doc-types"

export default {
  usage: `import { WorkConflicts } from "@/components/swank/work-conflicts"

<WorkConflicts
  agents={[
    { name: "Finch", owner: "Mina" },
    { name: "Tally", owner: "Idris" },
  ]}
  overlaps={[
    {
      id: "a",
      title: "Both edit the price list",
      detail: "Row 14 changed twice today",
      agents: ["Finch", "Tally"],
      urgency: "High",
    },
  ]}
  onResolve={(id) => resolve(id)}
/>`,
  api: [
    {
      component: "WorkConflicts",
      props: [
        { name: "agents", type: "{ name: string; owner: string }[]", description: "Everyone who is working, and the person each one works for." },
        { name: "overlaps", type: "Overlap[]", description: "Where they get in each other's way. The most urgent come first." },
        { name: "onResolve", type: "(id: string) => void", description: "Runs with the id. The clash then leaves the list." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Overlap",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What clashes." },
        { name: "detail", type: "string", description: "A second line with more." },
        { name: "agents", type: "string[]", description: "Names of the agents involved." },
        { name: "urgency", type: `"High" | "Medium" | "Low"`, description: "Decides the order and the color." },
      ],
    },
  ],
} satisfies Doc
