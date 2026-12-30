import type { Doc } from "../doc-types"

export default {
  usage: `import { TreeSelect } from "@/components/swank/tree-select"

<TreeSelect label={label} options={options} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TreeSelect",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "options", type: "TreeOption[]", description: "The choices to show." },
        { name: "value", type: "string[]", description: "The chosen entries at the ends of the branches. A ticked branch adds all of its entries." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new value." },
        { name: "single", type: "boolean", description: "Allows one entry only and closes after the choice." },
        { name: "defaultOpen", type: "string[]", description: "Values of the branches that start unfolded." },
        { name: "placeholder", type: "string", default: '"Choose"', description: "Shown while the field is empty." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
} satisfies Doc
