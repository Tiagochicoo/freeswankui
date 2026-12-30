import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentTaskQueue } from "@/components/swank/agent-task-queue"

<AgentTaskQueue agent="Baton" tasks={tasks} onTasksChange={setTasks} />`,
  api: [
    {
      component: "AgentTaskQueue",
      props: [
        { name: "agent", type: "string", description: "Whose queue it is." },
        { name: "tasks", type: "{ id: string; title: string; minutes: number }[]", description: "In order. The first one is being worked on and stays first." },
        { name: "onTasksChange", type: "(tasks: QueuedTask[]) => void", description: "Called with the new order." },
        { name: "defaultOpen", type: "boolean", default: "false", description: "Starts as a list instead of a stack." },
      ],
    },
  ],
} satisfies Doc
