import type { Doc } from "../doc-types"

export default {
  usage: `import { LeaderBoard } from "@/components/swank/leader-board"

<LeaderBoard entries={entries} />`,
  api: [
    {
      component: "LeaderBoard",
      props: [
        { name: "entries", type: "LeaderEntry[]", description: "In any order. The highest score comes first." },
        { name: "you", type: "string", description: "The id of the person looking at it." },
        { name: "top", type: "number", default: "5", description: "How many places to show from the top." },
        { name: "unit", type: "string", default: '"points"', description: 'What is counted, such as "points".' },
      ],
    },
  ],
} satisfies Doc
