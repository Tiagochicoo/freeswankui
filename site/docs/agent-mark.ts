import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentMark } from "@/components/swank/agent-mark"

<AgentMark name={name} />`,
  api: [
    {
      component: "AgentMark",
      props: [
        { name: "name", type: "string", description: "The same name always gives the same mark and color." },
        { name: "working", type: "boolean", description: "" },
        { name: "tile", type: "boolean", description: "Adds a soft tile behind the mark." },
      ],
    },
  ],
} satisfies Doc
