import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptHistory } from "@/components/swank/prompt-history"

<PromptHistory nodes={nodes} onChange={onChange} />`,
  api: [
    {
      component: "PromptHistory",
      props: [
        { name: "nodes", type: "PromptNode[]", description: "The boxes to draw." },
        { name: "onChange", type: "(nodes: PromptNode[], active: string) => void", description: "The last prompt of the active branch." },
      ],
    },
  ],
} satisfies Doc
