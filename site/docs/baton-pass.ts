import type { Doc } from "../doc-types"

export default {
  usage: `import { BatonPass } from "@/components/swank/baton-pass"

<BatonPass
  task="Subtitles for episode 12"
  at={1}
  runners={[
    { agent: "Echo", job: "Listens", adds: "Transcript with 412 lines" },
    { agent: "Nib", job: "Edits", adds: "Shorter lines, no filler words" },
  ]}
/>`,
  api: [
    {
      component: "BatonPass",
      props: [
        { name: "task", type: "string", description: "What is handed from one agent to the next." },
        { name: "runners", type: "BatonRunner[]", description: "The agents, in the order they take over." },
        { name: "at", type: "number", description: "Position of the active agent. Equal to the length when all are done." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "BatonRunner",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "job", type: "string", description: "What it does, in a word." },
        { name: "adds", type: "string", description: "What it leaves behind, listed below once it is finished." },
      ],
    },
  ],
} satisfies Doc
