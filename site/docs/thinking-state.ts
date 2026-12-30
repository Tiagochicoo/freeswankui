import type { Doc } from "../doc-types"

export default {
  usage: `import { ThinkingState } from "@/components/swank/thinking-state"

<ThinkingState steps={steps} />`,
  api: [{ component: "ThinkingState", props: [{ name: "steps", type: "ThinkingStep[]", description: "The steps, in order." }] }],
} satisfies Doc
