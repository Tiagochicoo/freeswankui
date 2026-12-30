import type { Doc } from "../doc-types"

export default {
  usage: `import { CardNumberField } from "@/components/swank/card-number-field"

<CardNumberField label={label} value={value} onValueChange={onValueChange} />`,
  api: [
    {
      component: "CardNumberField",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "value", type: "CardDetails", description: "The current value." },
        { name: "onValueChange", type: "(value: CardDetails) => void", description: "Called with the new value." },
        { name: "holder", type: "string", default: '"Your name"', description: "The name on the drawn card." },
        { name: "plain", type: "boolean", description: "Hides the drawn card above the field." },
        { name: "showProblems", type: "boolean", description: "Shows every problem at once, for when someone tries to go on." },
        { name: "disabled", type: "boolean", description: "Turns the control off." },
      ],
    },
  ],
} satisfies Doc
