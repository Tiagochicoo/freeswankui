import type { Doc } from "../doc-types"

export default {
  usage: `import { Combobox } from "@/components/swank/combobox"

<Combobox label={label} options={options} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "Combobox",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "options", type: "ComboboxOption[]", description: "The choices to show." },
        { name: "value", type: "string[]", description: "The current value." },
        { name: "onValueChange", type: "(value: string[]) => void", description: "Called with the new value." },
        { name: "multiple", type: "boolean", description: "Allow more than one choice, shown as chips." },
        { name: "onCreate", type: "(text: string) => void", description: 'Adds a "Create" row for text that matches nothing.' },
        { name: "placeholder", type: "string", default: '"Search..."', description: "Shown while the field is empty." },
      ],
    },
  ],
} satisfies Doc
