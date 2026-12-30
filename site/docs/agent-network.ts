import type { Doc } from "../doc-types"

export default {
  usage: `import { AgentNetwork } from "@/components/swank/agent-network"

<AgentNetwork nodes={nodes} links={[["planner", "mail"]]} active={["planner-mail"]} onAnswer={allow} />`,
  api: [
    {
      component: "AgentNetwork",
      props: [
        { name: "nodes", type: "NetNode[]", description: "Each has an id, a label, a kind (agent or tool) and an x and y in a field of 100 by 60. asks shows a question under the graph." },
        { name: "links", type: "[string, string][]", description: "Pairs of ids to join." },
        { name: "active", type: "string[]", description: "The links in use, written as from-to. A dot runs along them." },
        { name: "onAnswer", type: "(id: string) => void", description: "Adds the row for questions. Runs when one is allowed." },
        { name: "answer", type: "string", default: `"Allow"`, description: "What the button says." },
        { name: "...props", type: `React.ComponentProps<"div">`, description: "Everything a div takes." },
      ],
    },
  ],
} satisfies Doc
