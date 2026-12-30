import type { Doc } from "../doc-types"

export default {
  usage: `import { RewindBranches } from "@/components/swank/rewind-branches"

<RewindBranches points={points} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "RewindBranches",
      props: [
        { name: "points", type: "Checkpoint[]", description: "Required." },
        { name: "active", type: "string", description: "Required." },
        { name: "onRewind", type: "(id: string) => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
