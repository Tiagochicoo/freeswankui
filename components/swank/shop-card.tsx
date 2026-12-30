"use client"

import * as React from "react"
import { Check, Heart, Plus } from "lucide-react"

import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { cn } from "@/lib/utils"

export type ShopItem = {
  id: string
  name: string
  note?: string
  price: number
  was?: number
  tag?: string
  kind: ProductKind
  colors: { name: string; value: string }[]
  soldOut?: boolean
}
export const money = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: value % 1 ? 2 : 0 })

export function ShopCard({
  item,
  saved,
  onSavedChange,
  onAdd,
  href = "#",
  className,
}: {
  item: ShopItem
  saved?: boolean
  onSavedChange?: (saved: boolean) => void
  onAdd?: (item: ShopItem, color: string) => void
  href?: string
  className?: string
}) {
  const group = React.useId()
  const [color, setColor] = React.useState(0)
  const [added, setAdded] = React.useState(false)
  React.useEffect(() => {
    if (!added) return
    const timer = setTimeout(() => setAdded(false), 1600)
    return () => clearTimeout(timer)
  }, [added])
  return (
    <article className={cn("group relative w-full text-sm", className)}>
      <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-muted/70">
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center p-[12%] transition-[scale] duration-500 ease-out group-hover:scale-106 motion-reduce:transition-none",
            item.soldOut && "opacity-45 grayscale"
          )}
        >
          <ProductArt kind={item.kind} color={item.colors[color].value} />
        </div>
        <div className="absolute top-3 left-3 flex gap-1.5">
          {item.soldOut ? (
            <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium shadow-xs">Sold out</span>
          ) : item.was ? (
            <span className="rounded-full bg-red-600 px-2.5 py-1 text-xs font-medium text-white">
              {Math.round((1 - item.price / item.was) * 100)}% off
            </span>
          ) : (
            item.tag && <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium shadow-xs">{item.tag}</span>
          )}
        </div>
        {onAdd && !item.soldOut && (
          <button
            type="button"
            onClick={() => {
              onAdd(item, item.colors[color].name)
              setAdded(true)
            }}
            className="absolute inset-x-3 bottom-3 z-10 flex h-10 items-center justify-center gap-2 rounded-2xl bg-background/90 font-medium shadow-md backdrop-blur transition-[opacity,translate,background-color] duration-250 outline-none hover:bg-background focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring pointer-fine:translate-y-2 pointer-fine:opacity-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100"
          >
            {added ? (
              <>
                <Check aria-hidden className="size-4 text-emerald-600 dark:text-emerald-400" />
                In your bag
              </>
            ) : (
              <>
                <Plus aria-hidden className="size-4" />
                Add to bag
              </>
            )}
          </button>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="min-w-0">
          <a
            href={href}
            className="block truncate font-medium outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {item.name}
          </a>
          {item.note && <span className="block truncate text-[13px] text-muted-foreground">{item.note}</span>}
        </h3>
        <p className="shrink-0 text-right font-medium tabular-nums">
          {money(item.price)}
          {item.was && <del className="block text-[13px] font-normal text-muted-foreground">{money(item.was)}</del>}
        </p>
      </div>
      {item.colors.length > 1 && (
        <div role="radiogroup" aria-label={`Color of ${item.name}`} className="relative z-10 mt-2 flex w-fit gap-0.5">
          {item.colors.map((option, i) => (
            <label
              key={option.name}
              title={option.name}
              className="flex size-6 cursor-pointer items-center justify-center rounded-full ring-foreground/70 has-checked:ring-1 has-focus-visible:ring-2 has-focus-visible:ring-ring"
            >
              <input type="radio" className="sr-only" aria-label={option.name} name={group} checked={color === i} onChange={() => setColor(i)} />
              <span className="size-3.5 rounded-full shadow-inner ring-1 ring-black/10" style={{ background: option.value }} />
            </label>
          ))}
        </div>
      )}
      {onSavedChange && (
        <button
          type="button"
          aria-pressed={!!saved}
          aria-label={`Save ${item.name}`}
          onClick={() => onSavedChange(!saved)}
          className="absolute top-2 right-2 z-10 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground shadow-xs backdrop-blur transition-[scale] outline-none hover:scale-108 focus-visible:ring-2 focus-visible:ring-ring active:scale-92"
        >
          <Heart aria-hidden className={cn("size-4 transition-colors", saved && "fill-red-500 text-red-500")} />
        </button>
      )}
    </article>
  )
}
