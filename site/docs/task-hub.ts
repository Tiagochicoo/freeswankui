import type { Doc } from "../doc-types"

export default {
  usage: `import { TaskHub } from "@/components/swank/task-hub"

<TaskHub agent={agent} person={person} task={task} doing={doing} files={files} tools={tools} />`,
  api: [
    {
      component: "TaskHub",
      props: [
        { name: "agent", type: "string", description: "The agent that does the work." },
        { name: "person", type: "string", description: "Who asked for it." },
        { name: "task", type: "string", description: "What was asked." },
        { name: "doing", type: "string", description: "What the agent is doing now." },
        { name: "files", type: "{ id: string; name: string }[]", description: "The files to show." },
        { name: "tools", type: "{ id: string; name: string; icon: React.ReactNode }[]", description: "The tools it can use." },
      ],
    },
  ],
} satisfies Doc
