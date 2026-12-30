import type { Doc } from "../doc-types"

export default {
  usage: `import { DecisionCycle } from "@/components/swank/decision-cycle"

<DecisionCycle
  at={1}
  rounds={["Rain is certain, closes the roof vents"]}
  stages={[
    { id: "1", label: "Observe", icon: <Eye /> },
    { id: "2", label: "Decide", icon: <Split /> },
    { id: "3", label: "Act", icon: <Zap /> },
  ]}
/>`,
  api: [
    {
      component: "DecisionCycle",
      props: [
        { name: "stages", type: "CycleStage[]", description: "The stages of one round, clockwise." },
        { name: "at", type: "number", description: "Position of the current stage, starting at 0." },
        { name: "rounds", type: "string[]", description: "What came out of each finished round, oldest first. The last three are listed." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
    {
      component: "CycleStage",
      props: [
        { name: "id", type: "string", description: "A unique id." },
        { name: "label", type: "string", description: "What happens in this stage." },
        { name: "icon", type: "React.ReactNode", description: "A small icon." },
      ],
    },
  ],
} satisfies Doc
