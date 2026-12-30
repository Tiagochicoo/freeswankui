import type { Doc } from "../doc-types"

export default {
  usage: `import { PlanOptions } from "@/components/swank/plan-options"

<PlanOptions label={label} options={options} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "PlanOptions",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "options", type: "PlanOption[]", description: "The choices to show." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(value: string) => void", description: "Called with the new value." },
        { name: "format", type: "(amount: number) => string", default: "String", description: "Turns a number into its label." },
      ],
    },
  ],
} satisfies Doc
