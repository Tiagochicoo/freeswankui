import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Loading, Skeleton } from "@/components/swank/skeleton"

export default function Demo() {
  const [loading, setLoading] = React.useState(true)
  const row = (a: React.ReactNode, b: React.ReactNode, c: React.ReactNode) => (
    <div className="flex items-center gap-3 rounded-2xl bg-card p-3.5 shadow-xs ring-1 ring-border/70">
      {a}
      <div className="flex-1 space-y-1.5">
        {b}
        {c}
      </div>
    </div>
  )
  return (
    <div className="w-full max-w-72 space-y-3 text-[13px]">
      <Loading
        loading={loading}
        fallback={row(<Skeleton className="size-9 rounded-full" />, <Skeleton className="w-28" />, <Skeleton className="w-40" />)}
      >
        {row(
          <SwankAvatar name="Mina Okoye" className="size-9 text-xs" />,
          <p className="h-4 leading-4 font-medium">Mina Okoye</p>,
          <p className="h-4 leading-4 text-muted-foreground">Owner, Harbor Studio</p>
        )}
      </Loading>
      <SwankButton size="sm" onClick={() => setLoading(!loading)}>
        {loading ? "Show content" : "Show skeleton"}
      </SwankButton>
    </div>
  )
}
