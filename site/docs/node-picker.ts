import type { Doc } from "../doc-types"

export default {
  usage: `import { NodePicker } from "@/components/swank/node-picker"

<NodePicker groups={groups} onPick={onPick} />`,
  api: [
    {
      component: "NodePicker",
      props: [
        { name: "label", type: "string", default: '"Add a step"', description: "The accessible name, shown when the component has a visible label." },
        { name: "groups", type: "{ label: string; items: PickerNode[] }[]", description: "The groups, in order." },
        { name: "onPick", type: "(node: PickerNode) => void", description: "Required." },
        { name: "onClose", type: "() => void", description: "Called for Escape." },
        { name: "autoFocus", type: "boolean", description: "" },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow up or down", action: "Move through the list" },
    { keys: "Enter", action: "Add the highlighted step" },
  ],
} satisfies Doc
