import type { Doc } from "../doc-types"

export default {
  usage: `import { CupBracket } from "@/components/swank/cup-bracket"

<CupBracket teams={teams} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "CupBracket",
      props: [
        {
          name: "teams",
          type: "CupTeam[]",
          description: "In the order of the draw: the first plays the second, the third plays the fourth. 4, 8, 16 or 32 teams.",
        },
        {
          name: "value",
          type: "Record<string, string>",
          description: 'The picked winner of each match, by round and place, such as { "0-1": "elm" }.',
        },
        { name: "onValueChange", type: "(value: Record<string, string>) => void", description: "Called with the new value." },
        {
          name: "scores",
          type: "Record<string, [number, number]>",
          description: "Final scores by match. These matches are over, and their winner is fixed.",
        },
      ],
    },
  ],
} satisfies Doc
