import type { Doc } from "../doc-types"

export default {
  usage: `import { RiskGrid } from "@/components/swank/risk-grid"

<RiskGrid
  threats={[
    {
      id: "1",
      title: "Too many rights",
      chance: 3,
      damage: 4,
      how: "The agent can delete records although it only reads them.",
      defense: "Give it a read-only key.",
    },
  ]}
  handled={handled}
  onHandledChange={setHandled}
/>`,
  api: [
    {
      component: "RiskGrid",
      props: [
        { name: "threats", type: "Threat[]", description: "What could go wrong. Threats with the same numbers share a cell." },
        { name: "handled", type: "string[]", description: "Ids of the ones that are taken care of." },
        { name: "onHandledChange", type: "(ids: string[]) => void", description: "Runs with the new list of ids." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "Threat",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "title", type: "string", description: "What the threat is called." },
        { name: "chance", type: "number", description: "How likely it is, 1 to 5." },
        { name: "damage", type: "number", description: "How bad it would be, 1 to 5." },
        { name: "how", type: "string", description: "How it happens." },
        { name: "defense", type: "string", description: "What to do about it." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Selects the threat in focus." },
  ],
} satisfies Doc
