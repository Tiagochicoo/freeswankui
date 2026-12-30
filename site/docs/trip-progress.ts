import type { Doc } from "../doc-types"

export default {
  usage: `import { TripProgress } from "@/components/swank/trip-progress"

<TripProgress agent={agent} from={from} to={to} left={left} />`,
  api: [
    {
      component: "TripProgress",
      props: [
        { name: "agent", type: "string", description: "The agent on its way." },
        { name: "from", type: "{ name: string; detail: string }", description: "Where it starts, with a second line." },
        { name: "to", type: "{ name: string; detail: string }", description: "Where it is going, with a second line." },
        { name: "left", type: "string", description: "0 to 1" },
        { name: "status", type: "string", default: '"On the way"', description: "The current state." },
      ],
    },
  ],
} satisfies Doc
