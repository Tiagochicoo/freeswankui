import type { Doc } from "../doc-types"

export default {
  usage: `import { DatePicker } from "@/components/swank/date-picker"

<DatePicker label="First run" value={date} onValueChange={setDate} min={new Date()} />`,
  examples: [
    { file: "birth-date", title: "Birth date", description: "Opens on the years, so any date is four presses away. Set max to today and defaultMonth to a likely year." },
    { file: "limits", title: "Limits", description: "Days, months and years outside min and max can't be chosen, and the arrows stop there." },
  ],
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
        { name: "defaultMonth", type: "Date", description: "The month to show while no day is chosen. Today's month if left out." },
        { name: "openTo", type: `"days" | "years"`, default: `"days"`, description: "What the calendar opens on while no day is chosen." },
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
    { keys: "Page Up, Page Down", action: "Move by a month. With Shift, by a year." },
    { keys: "Enter", action: "Chooses the day." },
    { keys: "Arrow keys, Page Up, Page Down", action: "In the list of years: move by one, by a row or by 20 years." },
    { keys: "0 to 9", action: "In the list of years: type a year to jump to it." },
    { keys: "Escape", action: "In the list of years: go back to the days." },
    { keys: "Escape", action: "Closes the calendar." },
  ],
} satisfies Doc
