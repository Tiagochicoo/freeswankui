import type { Doc } from "../doc-types"

export default {
  usage: `import { InfiniteCanvas } from "@/components/swank/infinite-canvas"

<InfiniteCanvas label={label} items={items} renderItem={renderItem} onSelect={onSelect} onItemChange={onItemChange} view={view} onViewChange={onViewChange} />`,
  api: [
    {
      component: "InfiniteCanvas",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "items", type: "Item[]", description: "The rows to show, in order." },
        { name: "renderItem", type: "(item: Item, selected: boolean) => React.ReactNode", description: "Required." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(id: string | undefined) => void", description: "Called with the item the person picks." },
        {
          name: "onItemChange",
          type: '(id: string, change: Partial<Pick<CanvasItem, "x" | "y" | "width" | "height">>) => void',
          description: "Called while an item is moved or resized.",
        },
        { name: "onRemove", type: "(id: string) => void", description: "Called for the Delete key." },
        {
          name: "mode",
          type: '"select" | "pan" | "place"',
          default: '"select"',
          description: '"place" calls onPlace with the spot that was clicked.',
        },
        { name: "onPlace", type: "(x: number, y: number) => void", description: "" },
        { name: "view", type: "CanvasView", description: "Required." },
        { name: "onViewChange", type: "React.Dispatch<React.SetStateAction<CanvasView>>", description: "Required." },
        { name: "children", type: "React.ReactNode", description: "Drawn over the items in canvas coordinates, such as cursors and comment pins." },
      ],
    },
  ],
} satisfies Doc
