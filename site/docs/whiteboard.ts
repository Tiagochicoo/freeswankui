import type { Doc } from "../doc-types"

export default {
  usage: `import { Whiteboard } from "@/components/swank/blocks/whiteboard"

<Whiteboard />`,
  api: [
    {
      component: "Whiteboard",
      props: [
        { name: "label", type: "string", default: '"Whiteboard"', description: "The accessible name, shown when the component has a visible label." },
        { name: "defaultBoard", type: "Board", default: "empty", description: "" },
        { name: "onBoardChange", type: "(board: Board) => void", description: "" },
        {
          name: "people",
          type: "(Collaborator & { x?: number; y?: number; message?: string })[]",
          description: "Other people on the board, with the spot their cursor is at.",
        },
        { name: "me", type: "string", default: '"You"', description: "The name on new notes and comments." },
      ],
    },
  ],
} satisfies Doc
