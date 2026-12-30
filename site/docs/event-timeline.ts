import type { Doc } from "../doc-types"

export default {
  usage: `import { EventTimeline } from "@/components/swank/event-timeline"

<EventTimeline label={label} events={events} />`,
  api: [
    {
      component: "EventTimeline",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "events", type: "TimelineEvent[]", description: "The events, in time order." },
        {
          name: "layout",
          type: '"side" | "split"',
          default: '"side"',
          description: '"split" puts events on both sides of the line when there is room.',
        },
        { name: "limit", type: "number", description: "Shows this many first, with a button for the rest." },
      ],
    },
  ],
} satisfies Doc
