import type { Doc } from "../doc-types"

export default {
  usage: `import { ReworkLoop } from "@/components/swank/rework-loop"

<ReworkLoop
  steps={[
    { agent: "Finch", label: "Build", state: "done", note: "3 tries" },
    { agent: "Tally", label: "Test", state: "done" },
    { agent: "Nib", label: "Review", state: "working" },
  ]}
  returns={[
    { from: 1, to: 0, count: 2, why: "failed" },
    { from: 2, to: 0, count: 1, why: "changes" },
  ]}
/>`,
  api: [
    {
      component: "ReworkLoop",
      props: [
        { name: "steps", type: "LoopStep[]", description: "The stages, in order." },
        { name: "returns", type: "{ from: number; to: number; count: number; why?: string }[]", description: "How often work was sent back: from and to are positions in the list, starting at 0." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "LoopStep",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "label", type: "string", description: "The name of the stage." },
        { name: "state", type: `"done" | "working" | "waiting"`, description: "The stage that is working gets a blue border." },
        { name: "note", type: "string", description: "A few words in place of the agent's name. Optional." },
      ],
    },
  ],
} satisfies Doc
