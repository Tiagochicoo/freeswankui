import type { Doc } from "../doc-types"

export default {
  usage: `import { GroupedRun } from "@/components/swank/grouped-run"

<GroupedRun
  goal="Plan the second shop"
  lines={[
    { id: "1", agent: "Wick", text: "Leads the research", state: "running", seconds: 12 },
    { id: "2", agent: "Finch", text: "Reads the city report", lead: "Wick", state: "done", seconds: 18 },
  ]}
/>`,
  api: [
    {
      component: "GroupedRun",
      props: [
        { name: "goal", type: "string", description: "The title of the run." },
        { name: "lines", type: "RunLine[]", description: "Oldest first. A line with a lead is shown under that lead. New lines slide in and scroll into view until the person scrolls away." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RunLine",
      props: [
        { name: "agent", type: "string", description: "Who does the job." },
        { name: "text", type: "string", description: "What it is doing." },
        { name: "lead", type: "string", description: "Name of the agent it works for. Leave out for a lead." },
        { name: "state", type: `"running" | "done" | "waiting" | "failed"`, description: "Decides the mark at the end of the line." },
        { name: "seconds", type: "number", description: "How long it took. The clock goes on from here while it runs." },
      ],
    },
  ],
} satisfies Doc
