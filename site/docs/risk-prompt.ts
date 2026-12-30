import type { Doc } from "../doc-types"

export default {
  usage: `import { RiskPrompt } from "@/components/swank/risk-prompt"

<RiskPrompt agent={agent} />`,
  api: [
    {
      component: "RiskPrompt",
      props: [
        { name: "agent", type: "string", description: "The agent that asks, with its face." },
        { name: "reason", type: "string", description: 'What it wants to do, such as "Refund order 4817".' },
        { name: "risk", type: '"Low" | "Medium" | "High"', default: '"Medium"', description: "How bad a mistake would be. Decides the color of the label." },
        { name: "onDecide", type: "(approved: boolean) => void", description: "Goes ahead by itself after this many seconds. Leave out to wait." },
        { name: "children", type: "React.ReactNode", description: "The content." },
      ],
    },
  ],
} satisfies Doc
