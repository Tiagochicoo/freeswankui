import type { Doc } from "../doc-types"

export default {
  usage: `import { Calendar } from "@/components/swank/calendar"

<Calendar
  events={events}
  defaultView="Week"
  onCreate={(start) => add(start)}
  onChange={(event, start, end) => save(event.id, start, end)}
/>`,
  api: [
    {
      component: "Calendar",
      props: [
        {
          name: "events",
          type: "{ id: string; title: string; start: Date; end: Date; tone?: Tone; people?: string[]; detail?: string }[]",
          description: "The events, in any order.",
        },
        { name: "defaultDate", type: "Date", description: "The day to open on." },
        { name: "defaultView", type: `"Day" | "Week" | "Month"`, default: `"Week"`, description: "The view to open with." },
        { name: "selected", type: "string", description: "Id of the chosen event." },
        { name: "onSelect", type: "(event: CalendarEvent) => void", description: "Called when someone opens an event." },
        { name: "onCreate", type: "(start: Date) => void", description: "Called with the time of an empty slot." },
        { name: "onChange", type: "(event: CalendarEvent, start: Date, end: Date) => void", description: "Turns on moving and resizing." },
        { name: "hours", type: "[number, number]", description: "First and last hour shown. They stretch to fit the events." },
        { name: "loading", type: "boolean", default: "false", description: "Draws placeholders while the events are on their way." },
        { name: "actions", type: "React.ReactNode", description: "Buttons on the right of the toolbar." },
      ],
    },
    {
      component: "CalendarGrid",
      props: [
        { name: "days", type: "Date[]", description: "The days to show side by side." },
        { name: "now", type: "Date", description: "Draws a line at this time." },
        {
          name: "the rest",
          type: "CalendarProps",
          description: "Also takes events, selected, onSelect, onCreate, onChange, hours and loading, as above.",
        },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow keys", action: "Moves between empty slots." },
    { keys: "Enter", action: "Opens an event, or makes one in an empty slot." },
    { keys: "Alt + arrow keys", action: "Moves the focused event." },
    { keys: "Alt + Shift + ↑ ↓", action: "Makes it shorter or longer." },
  ],
} satisfies Doc
