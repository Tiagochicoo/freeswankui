"use client"

import * as React from "react"
import { Heart } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { MenuSelect } from "@/components/swank/menu-select"
import { money, ShopCard, type ShopItem } from "@/components/swank/shop-card"
import { cn } from "@/lib/utils"

export function ProductShelf({
  title,
  items,
  onAdd,
  className,
}: {
  title: string
  items: (ShopItem & { group: string })[]
  onAdd?: (item: ShopItem, color: string) => void
  className?: string
}) {
  const top = Math.ceil(Math.max(...items.map((item) => item.price)) / 10) * 10
  const [group, setGroup] = React.useState("Everything")
  const [limit, setLimit] = React.useState(top)
  const [sort, setSort] = React.useState("Featured")
  const [saved, setSaved] = React.useState<string[]>([])
  const [onlySaved, setOnlySaved] = React.useState(false)
  const list = items.filter(
    (item) => (group === "Everything" || item.group === group) && item.price <= limit && (!onlySaved || saved.includes(item.id))
  )
  const shown = sort === "Featured" ? list : list.toSorted((a, b) => (sort === "Price, low first" ? a.price - b.price : b.price - a.price))
  const reset = () => {
    setGroup("Everything")
    setLimit(top)
    setOnlySaved(false)
  }
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-12", className)}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h2>
        <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
          {shown.length} of {items.length}
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border/70 py-3 text-[13px]">
        <div role="group" aria-label="Type" className="flex flex-wrap gap-1">
          {["Everything", ...new Set(items.map((item) => item.group))].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
              className="h-8 rounded-full px-3 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-foreground aria-pressed:text-background"
            >
              {name}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2.5">
          <span className="text-muted-foreground">Up to</span>
          <input
            type="range"
            min={10}
            max={top}
            step={10}
            value={limit}
            onChange={(event) => setLimit(Number(event.target.value))}
            className="w-24 accent-brand-600"
          />
          <span className="w-10 tabular-nums">{money(limit)}</span>
        </label>
        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            aria-pressed={onlySaved}
            onClick={() => setOnlySaved(!onlySaved)}
            className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
          >
            <Heart aria-hidden className={cn("size-3.5", onlySaved && "fill-red-500 text-red-500")} />
            <span className="tabular-nums">{saved.length}</span>
            <span className="sr-only">saved</span>
          </button>
          <MenuSelect label="Sort" options={["Featured", "Price, low first", "Price, high first"]} value={sort} onValueChange={setSort} />
        </div>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4">
        {shown.map((item) => (
          <li key={item.id} className="transition-opacity duration-400 starting:opacity-0">
            <ShopCard
              item={item}
              onAdd={onAdd}
              saved={saved.includes(item.id)}
              onSavedChange={(on) => setSaved(on ? [...saved, item.id] : saved.filter((id) => id !== item.id))}
            />
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <div className="py-20 text-center text-sm">
          <p className="font-medium">Nothing on this shelf</p>
          <p className="mt-1 text-muted-foreground">Try a higher price or another type.</p>
          <SwankButton className="mt-4" onClick={reset}>
            Show everything
          </SwankButton>
        </div>
      )}
    </section>
  )
}
