import type { Doc } from "../doc-types"

export default {
  usage: `import { ApprovalCard } from "@/components/swank/approval-card"

<ApprovalCard agent={agent} />`,
  api: [
    {
      component: "ApprovalCard",
      props: [
        { name: "agent", type: "string", description: "Required." },
        { name: "reason", type: "string", description: 'What it wants to do, such as "Refund order 4817".' },
        { name: "risk", type: '"Low" | "Medium" | "High"', default: '"Medium"', description: "" },
        { name: "onDecide", type: "(approved: boolean) => void", description: "Goes ahead by itself after this many seconds. Leave out to wait." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
