import type { Doc } from "../doc-types"

export default {
  usage: `import { TimePicker } from "@/components/swank/time-picker"

<TimePicker label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TimePicker",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "number", description: "Minutes from midnight." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with the new value." },
        { name: "step", type: "number", default: "30", description: "How far one step moves the value." },
        { name: "min", type: "number", default: "0", description: "The lowest allowed value." },
        { name: "max", type: "number", default: "1439", description: "The highest allowed value." },
        { name: "clock", type: "12 | 24", default: "12", description: "" },
        { name: "hint", type: "string", description: "A short line under the control." },
      ],
    },
  ],
} satisfies Doc
