"use client"

import * as React from "react"
import { Check, ReceiptText, Repeat, Search } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { money } from "@/components/swank/shop-card"
import { Badge } from "@/components/swank/badge"
import { cn } from "@/lib/utils"

export type PastOrder = {
  id: string
  date: string
  total: number
  state: "On its way" | "Delivered" | "Returned"
  items: { name: string; kind: ProductKind; color: string }[]
}

export function OrderArchive({
  title = "Your orders",
  orders,
  onAgain,
  className,
}: {
  title?: string
  orders: PastOrder[]
  onAgain?: (id: string) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [again, setAgain] = React.useState<string[]>([])
  const tone = { "On its way": "blue", Delivered: "green", Returned: "gray" } as const
  const shown = orders.filter((order) =>
    `${order.id} ${order.items.map((item) => item.name).join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())
  )
  return (
    <section className={cn("mx-auto w-full max-w-4xl px-5 py-12 text-sm", className)}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
        <label className="flex h-10 w-full items-center gap-2.5 rounded-xl px-3.5 ring-1 ring-border focus-within:ring-2 focus-within:ring-ring sm:w-64 dark:bg-input/30">
          <Search aria-hidden className="size-4 text-muted-foreground" />
          <input
            type="search"
            aria-label="Search orders"
            placeholder="Search orders"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
      </div>
      <ul className="space-y-3">
        {shown.map((order) => {
          const done = again.includes(order.id)
          return (
            <li key={order.id} className="flex flex-wrap items-center gap-x-5 gap-y-4 rounded-3xl bg-card p-4 pr-5 shadow-xs ring-1 ring-border/70">
              <span className="flex max-sm:w-full">
                {order.items.slice(0, 3).map((item, i) => (
                  <span key={item.name} title={item.name} className={cn("size-16 rounded-2xl bg-muted p-1 ring-3 ring-card", i > 0 && "-ml-5")}>
                    <ProductArt kind={item.kind} color={item.color} label={item.name} />
                  </span>
                ))}
              </span>
              <div className="min-w-0 flex-1 basis-0 sm:basis-48">
                <p className="flex items-center gap-2.5">
                  <span className="font-semibold tabular-nums">{order.id}</span>
                  <Badge appearance="outline" tone={tone[order.state]}>
                    {order.state}
                  </Badge>
                </p>
                <p className="mt-1 truncate text-muted-foreground">{order.items.map((item) => item.name).join(", ")}</p>
              </div>
              <p className="text-right tabular-nums">
                <span className="block font-medium">{money(order.total)}</span>
                <span className="block text-muted-foreground">{order.date}</span>
              </p>
              <div className="flex gap-2 max-sm:w-full">
                <SwankButton
                  className="max-sm:flex-1"
                  onClick={() => {
                    setAgain([...again, order.id])
                    onAgain?.(order.id)
                  }}
                  disabled={done}
                >
                  {done ? (
                    <>
                      <Check />
                      In your bag
                    </>
                  ) : (
                    <>
                      <Repeat />
                      Buy again
                    </>
                  )}
                </SwankButton>
                <IconButton label={`Receipt for ${order.id}`}>
                  <ReceiptText />
                </IconButton>
              </div>
            </li>
          )
        })}
      </ul>
      {shown.length === 0 && <p className="py-16 text-center text-muted-foreground">No order matches</p>}
    </section>
  )
}
