import type { Doc } from "../doc-types"

export default {
  usage: `import { BoardingPass } from "@/components/swank/boarding-pass"

<BoardingPass passes={passes} airline={airline} />`,
  api: [
    {
      component: "BoardingPass",
      props: [
        { name: "passes", type: "BoardingPassData[]", description: "One for each traveler." },
        { name: "airline", type: "string", description: "The name on top." },
        { name: "status", type: "string", description: 'A short state, such as "On time".' },
        { name: "logo", type: "React.ReactNode", description: "A mark before the airline name." },
      ],
    },
  ],
} satisfies Doc
