import type { Doc } from "../doc-types"

export default {
  usage: `import { FlowCanvas } from "@/components/swank/flow-canvas"

<FlowCanvas label={label} nodes={nodes} edges={edges} renderNode={renderNode} width={width} height={height} />`,
  api: [
    {
      component: "FlowCanvas",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "nodes", type: "Node[]", description: "The boxes to draw." },
        { name: "edges", type: "FlowEdge[]", description: "The lines between boxes." },
        { name: "renderNode", type: "(node: Node) => React.ReactNode", description: "Required." },
        { name: "width", type: "number", description: "The drawing size in pixels. It scales down to fit narrow spaces." },
        { name: "height", type: "number", description: "Required." },
        { name: "interactive", type: "boolean", description: "Adds panning, zooming and a dotted background." },
        { name: "onMove", type: "(id: string, x: number, y: number) => void", description: "Lets people drag boxes. Called with the new position." },
      ],
    },
  ],
} satisfies Doc
