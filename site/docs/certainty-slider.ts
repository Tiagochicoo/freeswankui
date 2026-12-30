import type { Doc } from "../doc-types"

export default {
  usage: `import { CertaintySlider } from "@/components/swank/certainty-slider"

<CertaintySlider
  samples={[
    { sure: 0.92, right: true },
    { sure: 0.55, right: false },
  ]}
  value={value}
  onValueChange={setValue}
/>`,
  api: [
    {
      component: "CertaintySlider",
      props: [
        { name: "samples", type: "{ sure: number; right: boolean }[]", description: "Past answers: how certain the agent was, 0 to 1, and whether it was right." },
        { name: "value", type: "number", description: "How certain it must be to act alone, 0 to 1." },
        { name: "onValueChange", type: "(value: number) => void", description: "Runs with the new value, in steps of 0.05." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "← →", action: "Moves the line by 5%." },
    { keys: "Home, End", action: "Goes to 0% or 100%." },
  ],
} satisfies Doc
