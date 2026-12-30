import type { Doc } from "../doc-types"

export default {
  usage: `import { DeadlineChain } from "@/components/swank/deadline-chain"

<DeadlineChain
  tasks={[
    { id: "a", title: "Collect recordings", agent: "Finch", time: 15 },
    { id: "b", title: "Transcribe interviews", agent: "Echo", time: 40, after: ["a"] },
    { id: "c", title: "Pick cover art", agent: "Fern", time: 20, after: ["a"] },
  ]}
  onTimeChange={(id, time) => update(id, time)}
/>`,
  api: [
    {
      component: "DeadlineChain",
      props: [
        { name: "tasks", type: "PathTask[]", description: "In an order where every task follows those it waits for. The chain that decides the end is worked out from them." },
        { name: "onTimeChange", type: "(id: string, time: number) => void", description: "Adds buttons that make a task 5 minutes shorter or longer. Runs with the id and the new time." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "PathTask",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What has to be done." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "time", type: "number", description: "How long it takes, in minutes." },
        { name: "after", type: "string[]", description: "Ids of the tasks that must be finished first. Optional." },
      ],
    },
  ],
} satisfies Doc
