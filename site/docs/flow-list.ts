import type { Doc } from "../doc-types"

export default {
  usage: `import { FlowList } from "@/components/swank/flow-list"

<FlowList
  label="Watering"
  steps={steps}
  links={[{ from: "check", to: "water", label: "Yes" }]}
  nameOf={(step) => step.title}
  renderStep={(step) => <NodeCard title={step.title} />}
/>`,
  api: [
    {
      component: "FlowList",
      props: [
        { name: "label", type: "string", description: "The name for screen readers." },
        { name: "steps", type: "Step[]", description: "The steps, in any order. Each needs an id." },
        { name: "links", type: "FlowListLink[]", description: "What leads to what, from one id to another. A label names the way out of a split, done draws the line in blue, and dashed marks a way that is not used." },
        { name: "renderStep", type: "(step: Step) => React.ReactNode", description: "Draws a step. A Node Card fits, because lines meet it in the middle of its icon." },
        { name: "nameOf", type: "(step: Step) => string", description: "The name of a step, for the add buttons and for lines that lead back up." },
        { name: "onAdd", type: "(from: string, to?: string) => void", description: "Puts a plus on every line. It gets the steps on both sides, and no second one where a way ends." },
        { name: "className", type: "string", description: "Extra classes for the outer element." },
      ],
    },
  ],
} satisfies Doc
