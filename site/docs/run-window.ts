import type { Doc } from "../doc-types"

export default {
  usage: `import { RunWindow } from "@/components/swank/run-window"

<RunWindow agent={agent} onValueChange={onValueChange} />`,
  api: [
    {
      component: "RunWindow",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "onValueChange", type: "(value: [number, number]) => void", description: "Start and end in hours." },
        { name: "now", type: "number", description: "The current time on the axis." },
      ],
    },
  ],
} satisfies Doc
