import * as React from "react"
import { RotateCw } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Loading, Skeleton } from "@/components/swank/skeleton"

const people = [
  ["Mina Okoye", "Owner", "$12,480"],
  ["Tom Reed", "Support lead", "$9,310"],
  ["Julia Stone", "Account manager", "$7,925"],
]

export default function Demo() {
  const [loading, setLoading] = React.useState(true)
  const row = "flex h-15 items-center gap-3 px-4"
  return (
    <div className="w-full max-w-sm text-[13px]">
      <div className="mb-3 flex items-center justify-between">
        <p className="font-semibold">Sales this month</p>
        <SwankButton size="sm" onClick={() => setLoading(!loading)}>
          <RotateCw />
          {loading ? "Show content" : "Load again"}
        </SwankButton>
      </div>
      <div className="divide-y divide-border/70 rounded-2xl bg-card shadow-xs ring-1 ring-border/70">
        <Loading
          loading={loading}
          delay={0}
          fallback={
            <div className="divide-y divide-border/70">
              {[28, 20, 26].map((width, i) => (
                <div key={i} className={row}>
                  <Skeleton className="size-9 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3" style={{ width: width * 4 }} />
                    <Skeleton className="h-2.5" style={{ width: width * 3 }} />
                  </div>
                  <Skeleton className="h-3 w-14" />
                </div>
              ))}
            </div>
          }
        >
          {people.map(([name, role, amount]) => (
            <div key={name} className={row}>
              <SwankAvatar name={name} className="size-9 text-xs" />
              <div className="flex-1 leading-[1.125rem]">
                <p className="font-medium">{name}</p>
                <p className="text-xs text-muted-foreground">{role}</p>
              </div>
              <span className="font-medium tabular-nums">{amount}</span>
            </div>
          ))}
        </Loading>
      </div>
    </div>
  )
}
