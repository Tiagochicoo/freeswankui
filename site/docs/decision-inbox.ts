import type { Doc } from "../doc-types"

export default {
  usage: `import { DecisionInbox } from "@/components/swank/decision-inbox"

<DecisionInbox
  onDecide={(id, answer) => save(id, answer)}
  onUndo={(id) => reopen(id)}
  decisions={[{ id: "1", question: "Publish the January post?", from: "Nib", answers: ["Publish", "Hold"] }]}
/>`,
  api: [
    {
      component: "DecisionInbox",
      props: [
        {
          name: "decisions",
          type: "{ id: string; question: string; from: string; detail?: string; answers: [string, string] }[]",
          description: "What is waiting. The first answer is the main button.",
        },
        { name: "onDecide", type: "(id: string, answer: string) => void", description: "Called with the answer." },
        { name: "onUndo", type: "(id: string) => void", description: "Called when someone takes an answer back." },
        { name: "empty", type: "React.ReactNode", default: "Nothing needs you right now", description: "Shown when there is nothing to decide." },
      ],
    },
  ],
} satisfies Doc
