import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentNode } from "@/components/swank/agent-node"

<AgentNode icon={icon} name={name} status={status} description={description} stats={stats} />`,
  api: [
    {
      component: "AgentNode",
      props: [
        { name: "icon", type: "React.ReactNode", description: "An icon shown before the text." },
        { name: "name", type: "string", description: "The name to show." },
        { name: "handle", type: "string", description: "A short name below the full one." },
        { name: "status", type: "string", description: 'What it is doing now, such as "Step 2 of 6".' },
        { name: "running", type: "boolean", description: "The agent is working now." },
        { name: "description", type: "string", description: "A second line under the title." },
        { name: "stats", type: "{ label: string; value: string }[]", description: "Numbers at the bottom, each with a label." },
        { name: "onEdit", type: "() => void", description: "Runs when the edit button is pressed." },
      ],
    },
  ],
} satisfies Doc
