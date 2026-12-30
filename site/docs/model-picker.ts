import type { Doc } from "../doc-types"

export default {
  usage: `import { ModelList } from "@/components/swank/model-picker"

<ModelList models={models} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "ModelList",
      props: [
        { name: "models", type: "ChatModel[]", description: "The models to show." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(name: string) => void", description: "Called with the new value." },
        { name: "onEffortChange", type: "(effort: Effort | undefined) => void", description: "Undefined when extended thinking is off." },
      ],
    },
    {
      component: "ModelPicker",
      props: [
        { name: "models", type: "ChatModel[]", description: "The models to show." },
        { name: "value", type: "string", description: "The current value." },
        { name: "onValueChange", type: "(name: string) => void", description: "Called with the new value." },
        { name: "onEffortChange", type: "(effort: Effort | undefined) => void", description: "Undefined when extended thinking is off." },
      ],
    },
  ],
} satisfies Doc
