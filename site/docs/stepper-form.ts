import type { Doc } from "../doc-types"

export default {
  usage: `import { StepperForm } from "@/components/swank/stepper-form"

<StepperForm label={label} steps={steps} onFinish={onFinish} />`,
  api: [
    {
      component: "StepperForm",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "steps", type: "FormStep[]", description: "The steps, in order." },
        { name: "onFinish", type: "() => void", description: "Required." },
        { name: "done", type: "React.ReactNode", description: "" },
        { name: "finishLabel", type: "string", default: '"Finish"', description: "" },
      ],
    },
  ],
} satisfies Doc
