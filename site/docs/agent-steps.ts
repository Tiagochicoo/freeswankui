import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentSteps } from "@/components/swank/agent-steps"

<AgentSteps
  summary="Worked for 12s"
  completed={1}
  steps={[
    { label: "Read the brief", detail: "3 pages" },
    { label: "Searching the docs", sources: ["Guide", "Changelog"] },
  ]}
/>`,
  examples: [
    { file: "live", title: "Live run", description: "Raise completed as your agent reports progress." },
    { file: "stopped", title: "Stopped", description: "Keeps the finished steps and marks where the run ended." },
  ],
  api: [
    {
      component: "AgentSteps",
      props: [
        { name: "steps", type: "{ label: string; detail?: React.ReactNode; sources?: string[] }[]", description: "The work, in order." },
        { name: "completed", type: "number", default: "steps.length", description: "Steps finished so far. The next one shows as running." },
        { name: "summary", type: "string", description: "The heading once every step is done." },
        { name: "stopped", type: "boolean", default: "false", description: "The run ended early, so nothing spins." },
        { name: "maxSources", type: "number", default: "4", description: "Source chips per step before the rest folds into a count." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the log." },
  ],
} satisfies Doc
