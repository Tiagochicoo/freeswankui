import type { Doc } from "../doc-types"

export default {
  when: "Use it to see why an agent did not know something that was said earlier.",
  usage: `import { FactChain } from "@/components/swank/fact-chain"

<FactChain
  stops={[
    { agent: "Baton", did: "Talked to Tom", passed: ["Order 4817"], lost: ["Prefers a call"] },
    { agent: "Nib", did: "Wrote the reply" },
  ]}
/>`,
  api: [
    {
      component: "FactChain",
      props: [
        { name: "stops", type: "HandoffStop[]", description: "The agents, in the order they took over." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "HandoffStop",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "did", type: "string", description: "What it did." },
        { name: "passed", type: "string[]", description: "Facts it told the next agent. Optional." },
        { name: "lost", type: "string[]", description: "Facts it knew and did not pass on. Optional." },
      ],
    },
  ],
} satisfies Doc
