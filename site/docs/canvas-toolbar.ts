import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasToolbar } from "@/components/swank/canvas-toolbar"

<CanvasToolbar tools={tools} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "CanvasToolbar",
      props: [
        { name: "label", type: "string", default: '"Tools"', description: "The accessible name, shown when the component has a visible label." },
        {
          name: "tools",
          type: '(CanvasTool | CanvasToolGroup | "line")[]',
          description: 'A tool, a group that opens a menu, or "line" for a divider.',
        },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(id: string) => void", description: "Called with the new value." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "" },
        { name: "shortcuts", type: "boolean", description: "Listens for the tool keys on the whole page, except while someone types." },
        { name: "children", type: "React.ReactNode", description: "Anything after the tools, such as undo and redo." },
      ],
    },
  ],
  keyboard: [
    { keys: "Tool key", action: "Pick that tool from anywhere on the page, when shortcuts is on" },
    { keys: "Arrow keys", action: "Pick the next or previous tool" },
  ],
} satisfies Doc
