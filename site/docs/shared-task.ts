import type { Doc } from "../doc-types"

export default {
  usage: `import { SharedTask } from "@/components/swank/shared-task"

<SharedTask title={title} lanes={lanes} end={end} />`,
  api: [
    {
      component: "SharedTask",
      props: [
        { name: "title", type: "string", description: "The heading." },
        { name: "lanes", type: "{ agent: string; bars: LaneBar[] }[]", description: "The rows, one per agent or person." },
        { name: "end", type: "number", description: "Handoffs as pairs of bar ids." },
        { name: "now", type: "number", description: "The current time on the axis." },
        { name: "defaultOpen", type: "boolean", default: "true", description: "Starts unfolded." },
      ],
    },
  ],
} satisfies Doc
