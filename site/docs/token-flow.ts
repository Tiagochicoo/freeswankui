import type { Doc } from "../doc-types"

export default {
  usage: `import { TokenFlow } from "@/components/swank/token-flow"

<TokenFlow sources={sources} models={models} />`,
  api: [
    {
      component: "TokenFlow",
      props: [
        { name: "sources", type: "{ label: string; tokens: Record<string, number> }[]", description: "The sources to list." },
        { name: "models", type: "{ name: string; /** Dollars per million tokens. */ price: number }[]", description: "The models to show." },
      ],
    },
  ],
} satisfies Doc
