import type { Doc } from "../doc-types"

export default {
  usage: `import { TimePicker } from "@/components/swank/time-picker"

<TimePicker label="Starts" value={570} onValueChange={setStart} />`,
  api: [
    {
      component: "TimePicker",
      props: [
        { name: "label", type: "string", description: "Names the control. It is shown above it." },
        { name: "value", type: "number", description: "Minutes from midnight, so 570 is 9:30." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with the new time in minutes." },
        { name: "step", type: "number", default: "30", description: "Minutes between the rows of the list." },
        { name: "min", type: "number", default: "0", description: "The earliest time." },
        { name: "max", type: "number", default: "1439", description: "The latest time." },
        { name: "clock", type: "12 | 24", default: "12", description: "How times are written." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint and marks the field as wrong." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow Down, Arrow Up", action: "Move to the next or previous time in the list." },
    { keys: "0 to 9", action: "Type a time in any common way, such as 930, 9:30 pm or 21.30." },
    { keys: "Enter", action: "Uses the time that was typed." },
    { keys: "Escape", action: "Closes the list." },
  ],
} satisfies Doc
