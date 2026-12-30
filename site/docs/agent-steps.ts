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
    { file: "approval", title: "Steps ahead, live lines and approval", description: "Lists what is still to come, shows what the current step is doing, and waits for a yes. Without a summary there is no heading." },
    { file: "stopped", title: "Stopped", description: "Keeps the finished steps and marks where the run ended." },
  ],
  api: [
    {
      component: "AgentSteps",
      props: [
        { name: "steps", type: "AgentStep[]", description: "The work, in order: { label, detail?, sources?, seconds?, lines?, asks? }. Lines show while the step runs, and a step that asks waits for approval." },
        { name: "completed", type: "number", default: "steps.length", description: "Steps finished so far. The next one shows as running." },
        { name: "summary", type: "string", description: "The heading once every step is done. Leave it out for a plain list without a heading." },
        { name: "stopped", type: "boolean", default: "false", description: "The run ended early, so nothing spins." },
        { name: "upcoming", type: "boolean", default: "false", description: "Lists the steps still to come, in gray." },
        { name: "onApprove", type: "(step: AgentStep) => void", description: "Runs when the person approves a step that asks." },
        { name: "maxSources", type: "number", default: "4", description: "Source chips per step before the rest folds into a count." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Folds or unfolds the log." },
  ],
} satisfies Doc
