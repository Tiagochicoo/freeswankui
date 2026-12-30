import type { Doc } from "../doc-types"

export default {
  usage: `import { DraftKnockout } from "@/components/swank/draft-knockout"

<DraftKnockout
  rounds={[
    [
      { a: "Draft A", b: "Draft B", scoreA: 7.1, scoreB: 8.4, why: "B explains the ferry times." },
      { a: "Draft C", b: "Draft D", scoreA: 8.8, scoreB: 6.2, why: "D repeats itself." },
    ],
    [{ a: "Draft B", b: "Draft C", scoreA: 8.2, scoreB: 9, why: "C puts the best fact first." }],
  ]}
/>`,
  api: [
    {
      component: "DraftKnockout",
      props: [
        { name: "rounds", type: "BracketMatch[][]", description: "First round first. Every round has half as many matches as the one before." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "BracketMatch",
      props: [
        { name: "a", type: "string", description: "The first draft." },
        { name: "b", type: "string", description: "The second draft." },
        { name: "scoreA", type: "number", description: "Points for the first draft. Leave both out while it is being judged. Optional." },
        { name: "scoreB", type: "number", description: "Points for the second draft. Optional." },
        { name: "why", type: "string", description: "The reason of the judge, shown when the match is selected. Optional." },
      ],
    },
  ],
  keyboard: [
    { keys: "Enter, Space", action: "Selects the match in focus." },
  ],
} satisfies Doc
