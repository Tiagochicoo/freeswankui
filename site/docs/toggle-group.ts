import type { Doc } from "../doc-types"

export default {
  usage: `import { ToggleGroup } from "@/components/swank/toggle-group"

<ToggleGroup label={label} options={options} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ToggleGroup",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "options", type: "ToggleOption[]", description: "The choices to show." },
        { name: "value", type: "string[]", description: "The current value." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new value." },
        { name: "multiple", type: "boolean", description: "Allow several at once." },
        { name: "appearance", type: '"tray" | "chips"', default: '"tray"', description: '"tray" joins the buttons, "chips" keeps them apart.' },
      ],
    },
  ],
} satisfies Doc
