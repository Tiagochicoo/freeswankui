import type { Doc } from "../doc-types"

export default {
  usage: `import { DatePicker } from "@/components/swank/date-picker"

<DatePicker label={label} onValueChange={onValueChange} />`,
  api: [
    {
      component: "DatePicker",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "Date", description: "The current value." },
        { name: "onValueChange", type: "(value: Date | undefined) => void", description: "Called with the new value." },
        { name: "min", type: "Date", description: "The lowest allowed value." },
        { name: "max", type: "Date", description: "The highest allowed value." },
        { name: "disabled", type: "(date: Date) => boolean", description: "Turns the control off." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "A message that replaces the hint and marks the field as wrong." },
      ],
    },
  ],
} satisfies Doc
