import type { Doc } from "../doc-types"

export default {
  usage: `import { TrustKnob } from "@/components/swank/trust-knob"

<TrustKnob
  value={value}
  onValueChange={setValue}
  actions={[
    { id: "read", label: "Read orders", from: 0 },
    { id: "send", label: "Send replies", from: 1 },
    { id: "delete", label: "Delete anything", from: 2, locked: true },
  ]}
/>`,
  examples: [
    { file: "stops", title: "Your own stops", description: "Name as many stops as you need, and change the words under the list." },
  ],
  api: [
    {
      component: "TrustKnob",
      props: [
        { name: "value", type: "number", description: "Which stop the knob is on. The first is 0." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called when the knob is dragged or a stop is picked." },
        { name: "actions", type: "DialAction[]", description: "What the agent can do. from is the lowest stop where it runs without asking. locked always asks." },
        { name: "stops", type: "string[]", default: `["Careful", "Balanced", "Free"]`, description: "The names of the stops, from the least freedom to the most." },
        { name: "labels", type: "{ dial?: string; alone?: string; asks?: string }", description: "The words around the knob: its name, and what an action says when it runs alone or asks first." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Left, Right", action: "Turn the knob one stop" },
  ],
} satisfies Doc
