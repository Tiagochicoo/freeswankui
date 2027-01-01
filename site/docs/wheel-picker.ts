import type { Doc } from "../doc-types"

export default {
  usage: `import { WheelPicker } from "@/components/swank/wheel-picker"

<WheelPicker columns={columns} value={value} onValueChange={onValueChange} label={label} />`,
  api: [
    {
      component: "WheelPicker",
      props: [
        { name: "columns", type: "WheelColumn[]", description: "The columns, in order." },
        { name: "value", type: "Record<string, string>", description: "The chosen value of each column, by its id." },
        { name: "onValueChange", type: "(value: Record<string, string>) => void", description: "Called with the new value." },
        { name: "label", type: "string", description: "The accessible name of the whole field." },
      ],
    },
  ],
} satisfies Doc
