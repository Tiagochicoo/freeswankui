import type { Doc } from "../doc-types"

export default {
  usage: `import { CalendarGrid } from "@/components/swank/calendar"

<CalendarGrid days={days} events={events} />`,
  api: [
    {
      component: "CalendarGrid",
      props: [
        { name: "days", type: "Date[]", description: "Required." },
        { name: "events", type: "CalendarEvent[]", description: "The events, in time order." },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(event: CalendarEvent) => void", description: "Called with the item the person picks." },
        { name: "now", type: "Date", default: "new", description: "First and last hour shown." },
      ],
    },
    {
      component: "CalendarMonth",
      props: [
        { name: "events", type: "CalendarEvent[]", description: "The events, in time order." },
        { name: "defaultDate", type: "Date", description: "" },
        { name: "defaultView", type: '"Day" | "Week" | "Month"', default: '"Week"', description: "" },
        { name: "selected", type: "string", description: "The selected item." },
        { name: "onSelect", type: "(event: CalendarEvent) => void", description: "Called with the item the person picks." },
        { name: "onCreate", type: "(start: Date) => void", description: "" },
        { name: "hours", type: "[number, number]", description: "" },
      ],
    },
  ],
} satisfies Doc
