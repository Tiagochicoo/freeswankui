import type { Doc } from "../doc-types"

export default {
  usage: `import { DatePicker } from "@/components/swank/date-picker"

<DatePicker label="First run" value={date} onValueChange={setDate} min={new Date()} />`,
  api: [
    {
      component: "DatePicker",
      props: [
        { name: "label", type: "string", description: "Names the control. It is shown above it." },
        { name: "value", type: "Date", description: "The chosen day." },
        { name: "onValueChange", type: "(value: Date | undefined) => void", description: "Called with the new day, or with nothing after Clear." },
        { name: "min", type: "Date", description: "The first day that can be chosen." },
        { name: "max", type: "Date", description: "The last day that can be chosen." },
        { name: "disabled", type: "(date: Date) => boolean", description: "Return true for days that can't be chosen." },
        { name: "placeholder", type: "string", default: `"Pick a day"`, description: "Shown while no day is chosen." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint and marks the field as wrong." },
        { name: "required", type: "boolean", description: "Adds the star to the label." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Arrow Down", action: "Open the calendar on the chosen day." },
    { keys: "Arrow keys", action: "Move by a day or a week." },
    { keys: "Home, End", action: "Go to the start or end of the week." },
    { keys: "Page Up, Page Down", action: "Move by a month." },
    { keys: "Enter", action: "Chooses the day." },
    { keys: "Escape", action: "Closes the calendar." },
  ],
} satisfies Doc
