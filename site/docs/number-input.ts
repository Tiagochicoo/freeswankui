import type { Doc } from "../doc-types"

export default {
  usage: `import { NumberInput } from "@/components/swank/number-input"

<NumberInput label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "NumberInput",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "number", description: "The current value." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with the new value." },
        { name: "min", type: "number", default: "-Infinity", description: "The lowest allowed value." },
        { name: "max", type: "number", default: "Infinity", description: "The highest allowed value." },
        { name: "step", type: "number", default: "1", description: "How far one step moves the value." },
        { name: "unit", type: "string", description: "Shown after the value." },
        { name: "hint", type: "string", description: "A short line under the control." },
      ],
    },
  ],
} satisfies Doc
