import type { Doc } from "../doc-types"

export default {
  usage: `import { LikeRow } from "@/components/swank/like-row"

<LikeRow likes={likes} comments={comments} reposts={reposts} onLike={onLike} onRepost={onRepost} />`,
  api: [
    {
      component: "LikeRow",
      props: [
        { name: "likes", type: "number", description: "How many likes there are." },
        { name: "comments", type: "number", description: "How many comments there are." },
        { name: "reposts", type: "number", description: "How many reposts there are." },
        { name: "liked", type: "boolean", description: "Fills the heart." },
        { name: "reposted", type: "boolean", description: "Colors the repost icon." },
        { name: "onLike", type: "() => void", description: "Called when the heart is pressed. Change liked and likes here." },
        { name: "onRepost", type: "() => void", description: "Called when repost is pressed." },
        { name: "onComment", type: "() => void", description: "Called when the comment icon is pressed." },
        { name: "onShare", type: "() => void", description: "Called when share is pressed." },
      ],
    },
  ],
} satisfies Doc
