import type { Doc } from "../doc-types"

export default {
  usage: `import { NumberInput } from "@/components/swank/number-input"

<NumberInput label="Output limit" unit="tokens" min={500} max={32000} step={500} value={limit} onValueChange={setLimit} />`,
  api: [
    {
      component: "NumberInput",
      props: [
        { name: "label", type: "string", description: "Names the control. It is shown above it." },
        { name: "value", type: "number", description: "The current number." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called with a number inside the limits." },
        { name: "min", type: "number", description: "The lowest number." },
        { name: "max", type: "number", description: "The highest number." },
        { name: "step", type: "number", default: "1", description: "How far one press goes. Hold a button to keep going." },
        { name: "unit", type: "string", description: "Shown after the number." },
        { name: "hint", type: "string", description: "A short line under the control." },
        { name: "error", type: "string", description: "Replaces the hint and marks the field as wrong." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
  keyboard: [
    { keys: "Arrow Up, Arrow Down", action: "Move by one step." },
    { keys: "Page Up, Page Down", action: "Move by ten steps." },
    { keys: "Enter", action: "Uses the number that was typed." },
  ],
} satisfies Doc
