import type { Doc } from "../doc-types"

export default {
  usage: `import { RollingNumber } from "@/components/swank/reaction-bar"

<RollingNumber likes={likes} comments={comments} reposts={reposts} onLike={onLike} onRepost={onRepost} />`,
  api: [
    {
      component: "RollingNumber",
      props: [
        { name: "likes", type: "number", description: "Required." },
        { name: "comments", type: "number", description: "Required." },
        { name: "reposts", type: "number", description: "Required." },
        { name: "liked", type: "boolean", description: "" },
        { name: "reposted", type: "boolean", description: "" },
        { name: "onLike", type: "() => void", description: "Required." },
        { name: "onRepost", type: "() => void", description: "Required." },
        { name: "onComment", type: "() => void", description: "" },
        { name: "onShare", type: "() => void", description: "" },
      ],
    },
  ],
} satisfies Doc
