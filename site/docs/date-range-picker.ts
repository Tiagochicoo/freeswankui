import type { Doc } from "../doc-types"

export default {
  usage: `import { DateRangePicker } from "@/components/swank/date-range-picker"

const [range, setRange] = React.useState({ start: addDays(new Date(), -29), end: new Date() })

<DateRangePicker value={range} onValueChange={(range, comparison) => setRange(range)} />`,
  api: [
    {
      component: "DateRangePicker",
      props: [
        { name: "value", type: "{ start: Date; end: Date }", description: "The days in use." },
        { name: "onValueChange", type: "(value: DateRange, comparison: Comparison) => void", description: "Called after Apply. Comparison is Off, Previous period or Previous year." },
        { name: "className", type: "string", description: "Extra classes for the button." },
      ],
    },
    {
      component: "DateRangePanel",
      props: [
        { name: "value", type: "{ start: Date; end: Date }", description: "Where the panel starts." },
        { name: "onApply", type: "(value: DateRange, comparison: Comparison) => void", description: "Called by the main button." },
        { name: "onCancel", type: "() => void", description: "Adds a Cancel button." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move by a day or a week." },
    { keys: "Page Up, Page Down", action: "Move by a month." },
    { keys: "Enter", action: "Sets the start, then the end." },
    { keys: "Escape", action: "Closes the panel and keeps the old days." },
  ],
} satisfies Doc
