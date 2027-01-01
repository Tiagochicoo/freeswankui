import type { Doc } from "../doc-types"

export default {
  usage: `import { ZonePlanner } from "@/components/swank/zone-planner"

<ZonePlanner zones={zones} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ZonePlanner",
      props: [
        { name: "zones", type: "PlannerZone[]", description: "The first one sets the day that is shown." },
        { name: "value", type: "Date", description: "The start of the chosen time." },
        { name: "onValueChange", type: "(value: Date) => void", description: "Called with the new value." },
        { name: "duration", type: "number", default: "1", description: "How long it takes, in whole hours." },
      ],
    },
  ],
} satisfies Doc
