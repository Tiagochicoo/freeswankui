import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentWorkbench } from "@/components/swank/agent-workbench"

<AgentWorkbench agent={agent} person={person} task={task} doing={doing} files={files} tools={tools} />`,
  api: [
    {
      component: "AgentWorkbench",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "person", type: "string", description: "Required." },
        { name: "task", type: "string", description: "Required." },
        { name: "doing", type: "string", description: "Required." },
        { name: "files", type: "{ id: string; name: string }[]", description: "The files to show." },
        { name: "tools", type: "{ id: string; name: string; icon: React.ReactNode }[]", description: "Required." },
      ],
    },
  ],
} satisfies Doc
