import type { Doc } from "../doc-types"

export default {
  usage: `import { ConfirmDeck } from "@/components/swank/confirm-deck"

<ConfirmDeck gates={gates} />`,
  api: [
    {
      component: "ConfirmDeck",
      props: [
        { name: "gates", type: "ApprovalGate[]", description: "What waits for an answer. The first one is on top." },
        { name: "onAnswer", type: "(id: string, answer: GateAnswer, note?: string) => void", description: "Runs with the id, the answer, and the note if one was typed." },
      ],
    },
  ],
} satisfies Doc
