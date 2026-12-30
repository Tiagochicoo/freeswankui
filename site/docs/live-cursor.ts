import type { Doc } from "../doc-types"

export default {
  usage: `import { LiveCursor } from "@/components/swank/live-cursor"

<LiveCursor name={name} x={x} y={y} color={color} />`,
  api: [
    {
      component: "LiveCursor",
      props: [
        { name: "name", type: "string", description: "The name to show." },
        { name: "x", type: "number", description: "Position in pixels from the parent's top left corner." },
        { name: "y", type: "number", description: "Required." },
        { name: "color", type: "string", description: "Any CSS color." },
        { name: "message", type: "string", description: "What they are typing or doing. Replaces the name." },
        { name: "scale", type: "number", default: "1", description: "Keeps its size inside a zoomed parent." },
      ],
    },
  ],
} satisfies Doc
