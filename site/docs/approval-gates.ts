import type { Doc } from "../doc-types"

export default {
  usage: `import { ApprovalGates } from "@/components/swank/approval-gates"

<ApprovalGates gates={gates} />`,
  api: [
    {
      component: "ApprovalGates",
      props: [
        { name: "gates", type: "ApprovalGate[]", description: "Required." },
        { name: "onAnswer", type: "(id: string, answer: GateAnswer, note?: string) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
