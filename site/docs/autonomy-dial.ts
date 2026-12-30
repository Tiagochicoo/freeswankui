import type { Doc } from "../doc-types"

export default {
  usage: `import { AutonomyDial } from "@/components/swank/autonomy-dial"

<AutonomyDial
  value={value}
  onValueChange={setValue}
  actions={[
    { id: "read", label: "Read orders", from: 0 },
    { id: "send", label: "Send replies", from: 1 },
    { id: "delete", label: "Delete anything", from: 2, locked: true },
  ]}
/>`,
  api: [
    {
      component: "AutonomyDial",
      props: [
        { name: "value", type: "number", description: "Where the knob stands: 0 careful, 1 balanced, 2 free." },
        { name: "onValueChange", type: "(value: number) => void", description: "Called when the knob is dragged or a stop is picked." },
        { name: "actions", type: "DialAction[]", description: "What the agent can do. from is the lowest stop where it runs without asking. locked always asks." },
        { name: "className", type: "string", description: "Extra classes for the outer box." },
      ],
    },
  ],
  keyboard: [
    { keys: "Left, Right", action: "Turn the knob one stop" },
  ],
} satisfies Doc
