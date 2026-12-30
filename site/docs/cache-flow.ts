import type { Doc } from "../doc-types"

export default {
  usage: `import { CacheFlow } from "@/components/swank/cache-flow"

<CacheFlow sources={sources} saved={saved} />`,
  api: [
    {
      component: "CacheFlow",
      props: [
        {
          name: "sources",
          type: "{ label: string; requests: number; /** Share found in the cache, 0 to 1. */ hits: number }[]",
          description: "The sources to list.",
        },
        { name: "saved", type: "string", description: "Required." },
      ],
    },
  ],
} satisfies Doc
