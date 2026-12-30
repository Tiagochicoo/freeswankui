import type { Doc } from "../doc-types"

export default {
  usage: `import { Resizable } from "@/components/swank/resizable"

<Resizable>...</Resizable>`,
  api: [
    {
      component: "Resizable",
      props: [
        { name: "children", type: "[React.ReactNode, React.ReactNode]", description: "Exactly two panes." },
        { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "" },
        { name: "defaultSize", type: "number", default: "40", description: "Size of the first pane in percent." },
        { name: "min", type: "number", default: "20", description: "The lowest allowed value." },
        { name: "max", type: "number", default: "80", description: "The highest allowed value." },
        { name: "collapsible", type: "boolean", description: "Dragging well below the minimum folds the first pane away." },
        {
          name: "label",
          type: "string",
          default: '"Resize panes"',
          description: "The accessible name, shown when the component has a visible label.",
        },
      ],
    },
  ],
} satisfies Doc
