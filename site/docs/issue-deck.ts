import type { Doc } from "../doc-types"

export default {
  usage: `import { IssueDeck } from "@/components/swank/issue-deck"

<IssueDeck
  issues={[
    { id: "1", title: "Checkout adds tax twice", kind: "Bug", priority: "High", users: 212, agent: "Tally" },
    { id: "2", title: "People ask for gift cards", kind: "Idea", priority: "Medium", users: 64 },
  ]}
  onAssign={(id) => assign(id)}
/>`,
  api: [
    {
      component: "IssueDeck",
      props: [
        { name: "issues", type: "DeckIssue[]", description: "The reports, most important first." },
        { name: "onAssign", type: "(id: string) => void", description: "Runs with the id when an issue is handed to an agent." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "DeckIssue",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What was reported." },
        { name: "kind", type: `"Bug" | "Idea" | "Question"`, description: "Decides the label." },
        { name: "priority", type: `"High" | "Medium" | "Low"`, description: "How urgent it is." },
        { name: "users", type: "number", description: "How many people ran into it." },
        { name: "agent", type: "string", description: "Who already works on it. Optional." },
        { name: "link", type: "string", description: "Number of the pull request that fixes it. Optional." },
      ],
    },
  ],
} satisfies Doc
