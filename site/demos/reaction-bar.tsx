import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { ReactionBar } from "@/components/swank/reaction-bar"

export default function Demo() {
  const [liked, setLiked] = React.useState(false)
  const [reposted, setReposted] = React.useState(false)
  return (
    <article className="w-full max-w-sm rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
      <header className="flex items-center gap-2.5">
        <SwankAvatar name="Leela Varma" className="size-9 text-xs" />
        <div className="leading-[1.125rem]">
          <p className="font-semibold">Leela Varma</p>
          <p className="text-xs text-muted-foreground">2 hours ago</p>
        </div>
      </header>
      <p className="mt-3 text-sm leading-6 text-pretty">
        Three years, one kiln and far too many test tiles later, the studio shop is open. Thank you for every kind word along the way.
      </p>
      <ReactionBar
        className="mt-4 -ml-1"
        likes={liked ? 1284 : 1283}
        comments={42}
        reposts={reposted ? 97 : 96}
        liked={liked}
        reposted={reposted}
        onLike={() => setLiked(!liked)}
        onRepost={() => setReposted(!reposted)}
      />
    </article>
  )
}
