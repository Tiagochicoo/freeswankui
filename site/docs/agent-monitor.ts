import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentMonitor } from "@/components/swank/agent-monitor"

<AgentMonitor agent={agent} task={task} done={done} cost={cost} />`,
  api: [
    {
      component: "AgentMonitor",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "task", type: "string", description: "Required." },
        { name: "done", type: "MonitorStep[]", description: "Required." },
        { name: "current", type: "string", description: "" },
        { name: "cost", type: "number", description: "Required." },
        { name: "onAllow", type: "() => void", description: "A command waiting for the person." },
        { name: "onDeny", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
