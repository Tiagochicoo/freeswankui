import type { Doc } from "../doc-types"

export default {
  usage: `import { FlowCanvas } from "@/components/swank/flow-canvas"

<FlowCanvas label="Steps" nodes={nodes} edges={edges} renderNode={(node) => <Step {...node} />} width={700} height={240} />`,
  api: [
    {
      component: "FlowCanvas",
      props: [
        { name: "label", type: "string", description: "The name for screen readers." },
        { name: "nodes", type: "Node[]", description: "The boxes. Each has an id, an x and a y, and can have a width and a height." },
        { name: "edges", type: "FlowEdge[]", description: "The lines, from one id to another. They can have a label, a tone, dashes and a moving light." },
        { name: "renderNode", type: "(node: Node) => React.ReactNode", description: "Draws a box." },
        { name: "width", type: "number", description: "The drawing size in pixels. It gets smaller in narrow places, down to 72%." },
        { name: "height", type: "number", description: "The drawing size in pixels." },
        { name: "compact", type: "FlowCompact", description: "A second layout for phones: a width, a height, a place for each id, and how the lines run. Without it, the drawing scrolls sideways when it is too small." },
        { name: "interactive", type: "boolean", default: "false", description: "Adds panning, zooming and a dotted background." },
        { name: "onMove", type: "(id: string, x: number, y: number) => void", description: "Lets people drag boxes. Called with the new position." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Alt + arrows", action: "Moves the focused box, when onMove is set." },
  ],
} satisfies Doc
