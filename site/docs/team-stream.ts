import type { Doc } from "../doc-types"

export default {
  usage: `import { TeamStream } from "@/components/swank/team-stream"

<TeamStream
  events={[
    { id: "1", who: "Ana Beck", time: "10:04", text: "asked for a shorter text" },
    { id: "2", who: "Nib", agent: true, time: "10:06", text: "cut it to 90 words", quote: "Forty kites hang here." },
    { id: "3", who: "Nib", agent: true, time: "10:07", text: "passed the label on", to: "Baton" },
  ]}
/>`,
  api: [
    {
      component: "TeamStream",
      props: [
        { name: "events", type: "StreamEvent[]", description: "What people and agents did, in the order it should be listed. The filter shows all, people or agents." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "StreamEvent",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "who", type: "string", description: "The name of the person or the agent." },
        { name: "agent", type: "boolean", description: "Draws an agent's face instead of initials. Optional." },
        { name: "time", type: "string", description: "When it happened." },
        { name: "text", type: "string", description: "What they did, written to follow the name." },
        { name: "quote", type: "string", description: "A result, quoted under the line. Optional." },
        { name: "to", type: "string", description: "Who the work was handed to. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Moves between the filters." },
  ],
} satisfies Doc
