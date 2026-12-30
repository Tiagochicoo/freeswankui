import type { Doc } from "../doc-types"

export default {
  usage: `import { PromptVersions } from "@/components/swank/prompt-versions"

<PromptVersions nodes={nodes} onChange={onChange} />`,
  api: [
    {
      component: "PromptVersions",
      props: [
        { name: "nodes", type: "PromptNode[]", description: "The boxes to draw." },
        { name: "onChange", type: "(nodes: PromptNode[], active: string) => void", description: "The last prompt of the active branch." },
      ],
    },
  ],
} satisfies Doc
