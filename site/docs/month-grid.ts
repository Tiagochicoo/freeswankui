import type { Doc } from "../doc-types"

export default {
  usage: `import { MonthGrid } from "@/components/swank/month-grid"

<MonthGrid month={month} onMonthChange={onMonthChange} onSelect={onSelect} />`,
  api: [
    {
      component: "MonthGrid",
      props: [
        { name: "month", type: "Date", description: "Any day in the month to show." },
        { name: "onMonthChange", type: "(month: Date) => void", description: "Required." },
        { name: "selected", type: "Date", description: "The selected item." },
        { name: "range", type: "{ start: Date; end: Date }", description: "Shades every day from start to end." },
        { name: "onSelect", type: "(date: Date) => void", description: "Called with the item the person picks." },
        { name: "onHover", type: "(date: Date) => void", description: "" },
        { name: "min", type: "Date", description: "The lowest allowed value." },
        { name: "max", type: "Date", description: "The highest allowed value." },
        { name: "disabled", type: "(date: Date) => boolean", description: "Turns the control off." },
        { name: "weekStart", type: "0 | 1", default: "1", description: "0 is Sunday, 1 is Monday." },
        { name: "previous", type: "boolean", default: "true", description: "" },
        { name: "next", type: "boolean", default: "true", description: "" },
      ],
    },
  ],
} satisfies Doc
