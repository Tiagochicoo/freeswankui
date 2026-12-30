import type { Doc } from "../doc-types"

export default {
  usage: `import { SavePoints } from "@/components/swank/save-points"

<SavePoints checkpoints={checkpoints} active={active} onRewind={onRewind} />`,
  api: [
    {
      component: "SavePoints",
      props: [
        { name: "checkpoints", type: "Checkpoint[]", description: "The saved points, oldest first." },
        { name: "active", type: "string", description: "Id of the point the run is at." },
        { name: "onRewind", type: "(id: string) => void", description: "Runs with the id of the point to go back to." },
      ],
    },
  ],
} satisfies Doc
