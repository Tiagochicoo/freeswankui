import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentMark } from "@/components/swank/agent-mark"

<AgentMark tile name="Finch" working />`,
  api: [
    {
      component: "AgentMark",
      props: [
        { name: "name", type: "string", description: "The same name always gives the same face and color." },
        { name: "working", type: "boolean", description: "It walks on the spot and blinks. It stands still under reduced motion." },
        { name: "tile", type: "boolean", description: "Adds a soft tile behind the face." },
        { name: "className", type: "string", description: "Set the size here. Multiples of 8px, or 14px with a tile, keep the pixels sharp." },
      ],
    },
  ],
} satisfies Doc
