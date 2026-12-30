import type { Doc } from "../doc-types"

export default {
  usage: `import { LearnedRules } from "@/components/swank/learned-rules"

<LearnedRules
  rules={[
    {
      id: "1",
      state: "new",
      rule: "Always give the delivery day, not the number of days.",
      from: [{ who: "Mina Okoye", text: "Say Friday, not in three days." }],
    },
  ]}
  onKeep={(id) => keep(id)}
  onForget={(id) => forget(id)}
/>`,
  api: [
    {
      component: "LearnedRules",
      props: [
        { name: "rules", type: "LearnedRule[]", description: "The rules. New ones go on top, and an empty list explains where rules come from." },
        { name: "onKeep", type: "(id: string) => void", description: "Runs with the id when a new rule is kept. Set its state to kept." },
        { name: "onForget", type: "(id: string) => void", description: "Runs with the id when a rule is dropped. Take it out of the list." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "LearnedRule",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "rule", type: "string", description: "What the agent will do from now on." },
        { name: "from", type: "{ who: string; text: string }[]", description: "The corrections it was learned from, with who said them." },
        { name: "state", type: `"new" | "kept"`, description: "A new rule waits for a yes. A kept one is in use." },
      ],
    },
  ],
} satisfies Doc
