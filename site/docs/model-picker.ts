import type { Doc } from "../doc-types"

export default {
  usage: `import { ModelPicker } from "@/components/swank/model-picker"

<ModelPicker models={models} value={model} onValueChange={setModel} effort={effort} onEffortChange={setEffort} />`,
  api: [
    {
      component: "ModelPicker, ModelList",
      props: [
        { name: "models", type: "ChatModel[]", description: "Each has a name, a detail line, and speed, quality and cost from 1 to 5. It can also have a price, an icon, a tag, thinks and disabled." },
        { name: "value", type: "string", description: "The name of the picked model." },
        { name: "onValueChange", type: "(name: string) => void", description: "Runs when a model is picked." },
        { name: "effort", type: `"Low" | "Medium" | "High"`, description: "How long it thinks. Undefined when that is off." },
        { name: "onEffortChange", type: "(effort: Effort | undefined) => void", description: "Adds the switch for thinking longer, for models with thinks set." },
        { name: "className", type: "string", description: "Extra classes for the button, or for the list." },
      ],
    },
  ],
  keyboard: [
    { keys: "↑ ↓", action: "Picks the model above or below." },
    { keys: "Esc", action: "Closes the menu." },
  ],
} satisfies Doc
