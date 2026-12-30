import type { Doc } from "../doc-types"

export default {
  usage: `import { CacheHits } from "@/components/swank/cache-hits"

<CacheHits sources={sources} saved={saved} />`,
  api: [
    {
      component: "CacheHits",
      props: [
        {
          name: "sources",
          type: "{ label: string; requests: number; /** Share found in the cache, 0 to 1. */ hits: number }[]",
          description: "The sources to list.",
        },
        { name: "saved", type: "string", description: 'What the cache saved, such as "$214".' },
      ],
    },
  ],
} satisfies Doc
