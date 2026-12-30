import type { Doc } from "../doc-types"

export default {
  usage: `import { SelectionToolbar } from "@/components/swank/selection-toolbar"

<SelectionToolbar rect={rect} actions={actions} />`,
  api: [
    {
      component: "SelectionToolbar",
      props: [
        { name: "rect", type: "CanvasRect", description: "What it floats over." },
        { name: "actions", type: "SelectionAction[][]", description: "Buttons in groups, with a line between the groups." },
        { name: "colors", type: "{ name: string; value: string }[]", description: "Swatches, each with a CSS color." },
        { name: "color", type: "string", description: "" },
        { name: "onColorChange", type: "(value: string) => void", description: "" },
        { name: "children", type: "React.ReactNode", description: "Anything before the buttons, such as a font size." },
        { name: "side", type: '"top" | "bottom"', default: '"top"', description: "" },
        { name: "zoom", type: "number", default: "1", description: "The zoom of the canvas around it. Keeps the bar at one size." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow left or right", action: "Move between the buttons" },
  ],
} satisfies Doc
