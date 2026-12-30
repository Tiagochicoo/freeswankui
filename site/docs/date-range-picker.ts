import type { Doc } from "../doc-types"

export default {
  usage: `import { DateRangePicker } from "@/components/swank/date-range-picker"

const [range, setRange] = React.useState({ start: addDays(new Date(), -29), end: new Date() })

<DateRangePicker value={range} onValueChange={(range, comparison) => setRange(range)} />`,
  examples: [
    { file: "limits", title: "Limits", description: "Two years of history and nothing after today. Press a month's title to jump to another year." },
  ],
  api: [
    {
      component: "DateRangePicker",
      props: [
        { name: "value", type: "{ start: Date; end: Date }", description: "The days in use." },
        { name: "onValueChange", type: "(value: DateRange, comparison: Comparison) => void", description: "Called after Apply. Comparison is Off, Previous period or Previous year." },
        { name: "min", type: "Date", description: "The first day that can be chosen." },
        { name: "max", type: "Date", description: "The last day that can be chosen." },
        { name: "className", type: "string", description: "Extra classes for the button." },
      ],
    },
    {
      component: "DateRangePanel",
      props: [
        { name: "value", type: "{ start: Date; end: Date }", description: "Where the panel starts." },
        { name: "onApply", type: "(value: DateRange, comparison: Comparison) => void", description: "Called by the main button." },
        { name: "onCancel", type: "() => void", description: "Adds a Cancel button." },
        { name: "min", type: "Date", description: "The first day that can be chosen. Presets are cut to fit." },
        { name: "max", type: "Date", description: "The last day that can be chosen." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move by a day or a week." },
    { keys: "Page Up, Page Down", action: "Move by a month. With Shift, by a year." },
    { keys: "Enter", action: "Sets the start, then the end." },
    { keys: "Arrow keys, Page Up, Page Down", action: "In the list of years: move by one, by a row or by 20 years." },
    { keys: "0 to 9", action: "In the list of years: type a year to jump to it." },
    { keys: "Escape", action: "In the list of years: go back to the days." },
    { keys: "Escape", action: "Closes the panel and keeps the old days." },
  ],
} satisfies Doc
