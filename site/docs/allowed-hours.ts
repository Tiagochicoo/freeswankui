import type { Doc } from "../doc-types"

export default {
  usage: `import { AllowedHours } from "@/components/swank/allowed-hours"

<AllowedHours agent={agent} onValueChange={onValueChange} />`,
  api: [
    {
      component: "AllowedHours",
      props: [
        { name: "agent", type: "string", description: "The agent the hours are for." },
        { name: "onValueChange", type: "(value: [number, number]) => void", description: "Start and end in hours." },
        { name: "now", type: "number", description: "The current time on the axis." },
      ],
    },
  ],
} satisfies Doc
