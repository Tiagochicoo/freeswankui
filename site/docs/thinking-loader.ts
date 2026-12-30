import type { Doc } from "../doc-types"

export default {
  usage: `import { ThinkingLoader } from "@/components/swank/thinking-loader"

<ThinkingLoader phases={phases} />`,
  api: [
    {
      component: "ThinkingLoader",
      props: [
        { name: "phases", type: "string[]", description: "Required." },
        { name: "done", type: "string", default: '"Done"', description: "" },
      ],
    },
  ],
} satisfies Doc
