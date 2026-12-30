import type { Doc } from "../doc-types"

export default {
  usage: `import { RepeatPicker } from "@/components/swank/repeat-picker"

<RepeatPicker label={label} start={start} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "RepeatPicker",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "start", type: "Date", description: "The first time it happens. The weekday and the date come from it." },
        { name: "value", type: "RepeatRule", description: "The current value." },
        { name: "onValueChange", type: "(value: RepeatRule) => void", description: "Called with the new value." },
        { name: "preview", type: "number", default: "4", description: "How many coming dates to show." },
      ],
    },
  ],
} satisfies Doc
