import type { Doc } from "../doc-types"

export default {
  usage: `import { LiveSchedule } from "@/components/swank/live-schedule"

<LiveSchedule lanes={lanes} />`,
  api: [
    {
      component: "LiveSchedule",
      props: [
        { name: "lanes", type: "AgentLane[]", description: "The rows, one per agent or person." },
        { name: "links", type: "[string, string][]", description: "Seconds shown." },
        { name: "onApprove", type: "(id: string) => void", description: "Called when the person approves." },
      ],
    },
  ],
} satisfies Doc
