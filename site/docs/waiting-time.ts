import type { Doc } from "../doc-types"

export default {
  usage: `import { WaitingTime } from "@/components/swank/waiting-time"

<WaitingTime
  start={540}
  end={960}
  now={861}
  lanes={[{ agent: "Finch", work: [[540, 630]], waits: [{ id: "a", start: 630, ask: "May I order a sample?" }] }]}
  onAnswer={(id) => answer(id)}
/>`,
  api: [
    {
      component: "WaitingTime",
      props: [
        { name: "lanes", type: "WaitLane[]", description: "One row for each agent, with its work and its waits. A wait without an end is still open." },
        { name: "start", type: "number", description: "First minute shown." },
        { name: "end", type: "number", description: "Last minute shown. Time marks fall on round times." },
        { name: "now", type: "number", description: "The current minute." },
        { name: "onAnswer", type: "(id: string) => void", description: "Adds an Answer button to open questions." },
        { name: "formatTick", type: "(value: number) => string", description: "Turns a minute into the text of a time mark." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
} satisfies Doc
