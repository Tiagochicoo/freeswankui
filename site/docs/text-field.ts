import type { Doc } from "../doc-types"

export default {
  usage: `import { TextField } from "@/components/swank/text-field"

<TextField label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TextField",
      props: [
        { name: "label", type: "string", description: "The text above the field." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "optional", type: "boolean", description: "Marks the field as optional." },
        { name: "prefix", type: "React.ReactNode", description: "Text or an icon before the value." },
        { name: "suffix", type: "React.ReactNode", description: "Text or an icon after the value." },
        { name: "clearable", type: "boolean", description: "Adds a button that empties the field." },
        { name: "copyable", type: "boolean", description: "Adds a button that copies the value." },
      ],
    },
  ],
} satisfies Doc
