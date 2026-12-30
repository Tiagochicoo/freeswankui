import type { Doc } from "../doc-types"

export default {
  usage: `import { NodeLinks } from "@/components/swank/node-links"

<NodeLinks nodes={nodes} links={links} />`,
  api: [
    {
      component: "NodeLinks",
      props: [
        { name: "nodes", type: "LinkedNode[]", description: "The boxes to draw." },
        { name: "links", type: "NodeLink[]", description: "The links between items." },
        {
          name: "onConnect",
          type: "(ends: NodeEnds) => void",
          description: "Called when someone joins two ports. Leave out for lines that can't be changed.",
        },
        { name: "onRemove", type: "(id: string) => void", description: "Called when the person removes it." },
        {
          name: "onInsert",
          type: "(id: string, x: number, y: number) => void",
          description: "Adds a plus button to every line, for putting a step in between. The spot is in canvas pixels.",
        },
        {
          name: "onDrop",
          type: '(from: { node: string; port: string; side: "in" | "out" }, x: number, y: number) => void',
          description: "Called when a line is dropped on empty space, for adding a new step there.",
        },
        { name: "direction", type: '"right" | "down"', default: '"right"', description: "" },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it, so ports are as easy to hit when zoomed out." },
        { name: "children", type: "React.ReactNode", description: "The nodes. They sit above the lines and below the ports." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Start a line from the focused port, then finish it on another" },
    { keys: "Escape", action: "Drop the unfinished line" },
    { keys: "Delete", action: "Remove the focused line" },
  ],
} satisfies Doc
