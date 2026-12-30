import type { Doc } from "../doc-types"

export default {
  usage: `import { ConfirmDeck } from "@/components/swank/confirm-deck"

<ConfirmDeck gates={gates} />`,
  api: [
    {
      component: "ConfirmDeck",
      props: [
        { name: "gates", type: "ApprovalGate[]", description: "Required." },
        { name: "onAnswer", type: "(id: string, answer: GateAnswer, note?: string) => void", description: "" },
      ],
    },
  ],
} satisfies Doc
