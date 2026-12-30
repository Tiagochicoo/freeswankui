import type { Doc } from "../doc-types"

export default {
  usage: `import { SteerRun } from "@/components/swank/steer-run"

<SteerRun
  agent="Finch"
  at={1}
  steps={["Read the reviews", "Group them by topic", "Write a summary"]}
  notes={notes}
  onNote={(text) => addNote(text)}
  onInterrupt={(text) => restart(text)}
/>`,
  api: [
    {
      component: "SteerRun",
      props: [
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "steps", type: "string[]", description: "What the agent is going to do, in order." },
        { name: "at", type: "number", description: "Position of the current step. Equal to the length when all are done." },
        { name: "notes", type: "SteeringNote[]", description: "Notes that were sent so far." },
        { name: "onNote", type: "(text: string) => void", description: "Runs with a note that can wait until the next step." },
        { name: "onInterrupt", type: "(text: string) => void", description: "Runs with a message that should stop the current step." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "SteeringNote",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "text", type: "string", description: "What was written." },
        { name: "taken", type: "boolean", description: "The agent has read it. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter", action: "Sends the note for the next step." },
  ],
} satisfies Doc
