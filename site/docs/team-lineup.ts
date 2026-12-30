import type { Doc } from "../doc-types"

export default {
  usage: `import { TeamLineup } from "@/components/swank/team-lineup"

<TeamLineup players={players} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "TeamLineup",
      props: [
        { name: "players", type: "LineupPlayer[]", description: "The whole squad. Those without a spot are on the bench." },
        { name: "value", type: "Lineup", description: "The current value." },
        { name: "onValueChange", type: "(value: Lineup) => void", description: "Called with the new value." },
        { name: "shirt", type: "string", default: '"var(--brand-600)"', description: "Any CSS color for the shirts." },
      ],
    },
  ],
} satisfies Doc
