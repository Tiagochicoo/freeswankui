import type { Doc } from "../doc-types"

export default {
  usage: `import { DraftRefiner } from "@/components/swank/draft-refiner"

<DraftRefiner
  agent="Nib"
  goal={85}
  rounds={[
    { score: 41, draft: "Our museum is exciting for everyone.", critique: ["Could be about any museum"] },
    { score: 92, draft: "200 clocks, all running, none agreeing.", critique: [] },
  ]}
/>`,
  api: [
    {
      component: "DraftRefiner",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "rounds", type: "RefineRound[]", description: "Every version, first one first. The last one is open at the start." },
        { name: "goal", type: "number", description: "The score to reach, 0 to 100." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "RefineRound",
      props: [
        { name: "score", type: "number", description: "0 to 100." },
        { name: "draft", type: "string", description: "The text of this version." },
        { name: "critique", type: "string[]", description: "What the agent found wrong with it." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Opens the round in focus." },
  ],
} satisfies Doc
