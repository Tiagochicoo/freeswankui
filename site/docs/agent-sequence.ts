import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentSequence } from "@/components/swank/agent-sequence"

<AgentSequence actors={actors} messages={messages} />`,
  api: [
    {
      component: "AgentSequence",
      props: [
        { name: "actors", type: "{ name: string", description: "Required." },
        { name: "kind", type: '"agent" | "person" | "tool" }[]', description: "" },
        { name: "messages", type: "SequenceMessage[]", description: "The messages, oldest first." },
      ],
    },
  ],
} satisfies Doc
