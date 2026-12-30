import type { Doc } from "../doc-types"

export default {
  usage: `import { MonthGrid } from "@/components/swank/month-grid"

<MonthGrid month={month} onMonthChange={setMonth} selected={day} onSelect={setDay} />`,
  api: [
    {
      component: "MonthGrid",
      props: [
        { name: "month", type: "Date", description: "Any day in the month to show." },
        { name: "onMonthChange", type: "(month: Date) => void", description: "Called by the arrows and by the keyboard." },
        { name: "selected", type: "Date", description: "The chosen day." },
        { name: "range", type: "{ start: Date; end: Date }", description: "Shades every day from start to end." },
        { name: "onSelect", type: "(date: Date) => void", description: "Called with the pressed day." },
        { name: "onHover", type: "(date: Date) => void", description: "Called with the day under the pointer. Use it to preview a range." },
        { name: "min", type: "Date", description: "The first day that can be chosen." },
        { name: "max", type: "Date", description: "The last day that can be chosen." },
        { name: "disabled", type: "(date: Date) => boolean", description: "Return true for days that can't be chosen." },
        { name: "weekStart", type: "0 | 1", default: "1", description: "0 starts the week on Sunday, 1 on Monday." },
        { name: "previous", type: "boolean", default: "true", description: "Shows the arrow to the month before." },
        { name: "next", type: "boolean", default: "true", description: "Shows the arrow to the month after." },
        { name: "autoFocus", type: "boolean", description: "Puts the keyboard on the chosen day right away." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Move by a day or a week." },
    { keys: "Home, End", action: "Go to the start or end of the week." },
    { keys: "Page Up, Page Down", action: "Move by a month." },
    { keys: "Enter, Space", action: "Choose the day." },
  ],
} satisfies Doc
