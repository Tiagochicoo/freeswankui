import type { Doc } from "../doc-types"

export default {
  usage: `import { Select } from "@/components/swank/select"

<Select label={label} options={options} onValueChange={onValueChange} />`,
  api: [
    {
      component: "Select",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "options", type: "SelectOption[]", description: "The choices to show." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "placeholder", type: "string", default: '"Choose one"', description: "Shown while the field is empty." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
      ],
    },
  ],
} satisfies Doc
