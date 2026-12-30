import type { Doc } from "../doc-types"

export default {
  usage: `import { Resizable } from "@/components/swank/resizable"

<div className="h-80">
  <Resizable defaultSize={30} min={20} max={60} collapsible label="Resize the file list">
    <Files />
    <Editor />
  </Resizable>
</div>`,
  api: [
    {
      component: "Resizable",
      props: [
        { name: "children", type: "[React.ReactNode, React.ReactNode]", description: "Exactly two panes." },
        { name: "orientation", type: `"horizontal" | "vertical"`, default: `"horizontal"`, description: "Side by side, or one above the other." },
        { name: "defaultSize", type: "number", default: "40", description: "Size of the first pane in percent." },
        { name: "min", type: "number", default: "20", description: "Smallest size of the first pane in percent." },
        { name: "max", type: "number", default: "80", description: "Largest size of the first pane in percent." },
        { name: "collapsible", type: "boolean", description: "Dragging well below the minimum folds the first pane away." },
        { name: "stackBelow", type: "number", default: "440", description: "Narrower than this, in pixels, panes that sit side by side go one above the other. The divider keeps working. 0 never stacks." },
        { name: "label", type: "string", default: `"Resize panes"`, description: "Names the divider for screen readers." },
        { name: "onSizeChange", type: "(size: number) => void", description: "Called with the new size in percent." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move the divider by 5 percent." },
    { keys: "Home, End", action: "Go to the smallest or the largest size." },
    { keys: "Enter", action: "Folds the first pane away and back, if collapsible is set." },
  ],
} satisfies Doc
