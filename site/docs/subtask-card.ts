import type { Doc } from "../doc-types"

export default {
  usage: `import { SubtaskCard } from "@/components/swank/subtask-card"

<SubtaskCard
  title="Answer the weekend mail"
  subtasks={[
    { label: "Sort 48 messages", agent: "Baton", state: "done", seconds: 12 },
    { label: "Draft the replies", agent: "Nib", state: "running", seconds: 63 },
    { label: "Check the tone", agent: "Tally", state: "waiting" },
  ]}
/>`,
  api: [
    {
      component: "SubtaskCard",
      props: [
        { name: "title", type: "string", description: "The name of the whole task." },
        { name: "subtasks", type: "AgentSubtask[]", description: "The parts, in order. The one that is running shows under the title, so the card also works folded." },
        { name: "defaultOpen", type: "boolean", default: "true", description: "Starts with the list showing." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "AgentSubtask",
      props: [
        { name: "label", type: "string", description: "What this part does. Keep it unique within the card." },
        { name: "agent", type: "string", description: "The agent's name, which also draws its face." },
        { name: "state", type: `"done" | "running" | "waiting" | "failed"`, description: "Running shows a spinner and a clock that counts up." },
        { name: "seconds", type: "number", description: "Seconds it took, or seconds so far. Optional." },
        { name: "tries", type: "number", description: "From the second try on, a badge shows the number. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the list." },
  ],
} satisfies Doc
