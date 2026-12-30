import type { Doc } from "../doc-types"

export default {
  usage: `import { TextField } from "@/components/swank/text-field"

<TextField label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TextField",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
        { name: "optional", type: "boolean", description: "Marks the field as optional." },
        { name: "prefix", type: "React.ReactNode", description: "" },
        { name: "suffix", type: "React.ReactNode", description: "" },
        { name: "clearable", type: "boolean", description: "" },
        { name: "copyable", type: "boolean", description: "" },
      ],
    },
  ],
} satisfies Doc
