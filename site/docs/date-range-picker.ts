import type { Doc } from "../doc-types"

export default {
  usage: `import { DateRangePanel } from "@/components/swank/date-range-picker"

<DateRangePanel value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "DateRangePanel",
      props: [
        { name: "value", type: "DateRange", description: "The current value." },
        { name: "onValueChange", type: "(value: DateRange, comparison: Comparison) => void", description: "Called with the new value." },
      ],
    },
  ],
} satisfies Doc
