import type { Doc } from "../doc-types"

export default {
  usage: `import { SavePoints } from "@/components/swank/save-points"

<SavePoints checkpoints={checkpoints} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "SavePoints",
      props: [
        { name: "checkpoints", type: "Checkpoint[]", description: "Required." },
        { name: "active", type: "string", description: "Required." },
        { name: "onRewind", type: "(id: string) => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
