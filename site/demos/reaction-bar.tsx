import * as React from "react"

import { ReactionBar } from "@/components/swank/reaction-bar"

export default function Demo() {
  const [liked, setLiked] = React.useState(true)
  const [reposted, setReposted] = React.useState(false)
  return (
    <ReactionBar
      likes={liked ? 1284 : 1283}
      comments={42}
      reposts={reposted ? 97 : 96}
      liked={liked}
      reposted={reposted}
      onLike={() => setLiked(!liked)}
      onRepost={() => setReposted(!reposted)}
    />
  )
}
