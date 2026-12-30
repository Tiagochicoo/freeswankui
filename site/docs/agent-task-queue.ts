import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentTaskQueue } from "@/components/swank/agent-task-queue"

<AgentTaskQueue agent={agent} tasks={tasks} onTasksChange={onTasksChange} />`,
  api: [
    {
      component: "AgentTaskQueue",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "tasks", type: "QueuedTask[]", description: "The tasks to show." },
        { name: "onTasksChange", type: "(tasks: QueuedTask[]) => void", description: "Required." },
      ],
    },
  ],
} satisfies Doc
