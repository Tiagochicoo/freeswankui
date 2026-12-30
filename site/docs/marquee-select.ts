import type { Doc } from "../doc-types"

export default {
  usage: `import { MarqueeSelect } from "@/components/swank/marquee-select"

<MarqueeSelect items={items} selected={selected} onSelectedChange={onSelectedChange} />`,
  api: [
    {
      component: "MarqueeSelect",
      props: [
        { name: "label", type: "string", default: '"Canvas"', description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "(CanvasRect & { id: string })[]", description: "The boxes that can be selected." },
        { name: "selected", type: "string[]", description: "The ids of what is selected." },
        { name: "onSelectedChange", type: "(ids: string[]) => void", description: "Required." },
        {
          name: "mode",
          type: '"touch" | "cover"',
          default: '"touch"',
          description: '"touch" takes anything the box meets, "cover" only what fits inside it.',
        },
        { name: "view", type: "CanvasView", description: "The pan and zoom of the canvas, when this layer sits on top of one." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
  keyboard: [
    { keys: "Shift while dragging", action: "Add to the selection" },
    { keys: "Mod + A", action: "Select everything" },
    { keys: "Escape", action: "Clear the selection" },
  ],
} satisfies Doc
