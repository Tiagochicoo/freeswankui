import type { Doc } from "../doc-types"

export default {
  usage: `import { CanvasMinimap } from "@/components/swank/canvas-minimap"

<CanvasMinimap items={items} view={view} screen={screen} />`,
  api: [
    {
      component: "CanvasMinimap",
      props: [
        { name: "label", type: "string", default: '"Map"', description: "The accessible name, shown when the component has a visible label." },
        {
          name: "items",
          type: "(CanvasRect & { id: string; color?: string; image?: string })[]",
          description: "Everything on the canvas. `color` is any CSS color, and `image` shows a small picture.",
        },
        { name: "view", type: "CanvasView", description: "Required." },
        { name: "screen", type: "{ width: number; height: number }", description: "The size of the canvas on screen." },
        { name: "onViewChange", type: "(view: CanvasView) => void", description: "" },
        { name: "width", type: "number", default: "180", description: "" },
        { name: "height", type: "number", default: "116", description: "" },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move the view" },
    { keys: "Shift + Arrow keys", action: "Move the view further" },
    { keys: "+ or -", action: "Zoom in or out" },
  ],
} satisfies Doc
