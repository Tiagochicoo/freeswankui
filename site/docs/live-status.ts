import type { Doc } from "../doc-types"

export default {
  usage: `import { LiveStatus } from "@/components/swank/live-status"

<LiveStatus agent={agent} task={task} done={done} cost={cost} />`,
  api: [
    {
      component: "LiveStatus",
      props: [
        { name: "agent", type: "string", description: "The agent that is working." },
        { name: "task", type: "string", description: "What it was asked to do." },
        { name: "done", type: "MonitorStep[]", description: "The steps it has finished, oldest first." },
        { name: "current", type: "string", description: "What it is doing right now." },
        { name: "cost", type: "number", description: "What the run has cost so far, in dollars." },
        { name: "onAllow", type: "() => void", description: "A command waiting for the person." },
        { name: "onDeny", type: "() => void", description: "Runs when the person says no to that command." },
      ],
    },
  ],
} satisfies Doc
