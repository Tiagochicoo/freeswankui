"use client"

import * as React from "react"
import { Check, Minus } from "lucide-react"

import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { money } from "@/components/swank/shop-card"
import { cn } from "@/lib/utils"

export type VersusProduct = {
  id: string
  name: string
  price: number
  kind: ProductKind
  color: string
  values: Record<string, string | number | boolean>
}
export type VersusRow = { key: string; label: string; unit?: string; /** Which number wins. */ best?: "high" | "low" }

export function ProductVersus({
  title,
  products,
  rows,
  onAdd,
  className,
}: {
  title: string
  products: VersusProduct[]
  rows: VersusRow[]
  onAdd?: (id: string) => void
  className?: string
}) {
  const [only, setOnly] = React.useState(false)
  const all = (row: VersusRow) => products.map((product) => product.values[row.key])
  const wins = (row: VersusRow, value: unknown) => {
    if (!row.best || typeof value !== "number") return false
    const numbers = all(row).filter((item) => typeof item === "number")
    return value === Math[row.best === "high" ? "max" : "min"](...numbers) && new Set(numbers).size > 1
  }
  return (
    <section className={cn("mx-auto w-full max-w-6xl px-5 py-14 text-sm", className)}>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.035em]">{title}</h2>
        <label className="flex cursor-pointer items-center gap-2.5">
          <input type="checkbox" checked={only} onChange={(event) => setOnly(event.target.checked)} className="size-4 accent-brand-600" />
          Only what differs
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-150 table-fixed text-left">
          <thead>
            <tr>
              <td className="w-[22%]" />
              {products.map((product) => (
                <th key={product.id} scope="col" className="px-3 pb-6 align-top font-normal">
                  <span className="block rounded-3xl bg-muted/70 p-5">
                    <span className="mx-auto block max-w-36">
                      <ProductArt kind={product.kind} color={product.color} />
                    </span>
                  </span>
                  <span className="mt-3 block text-base font-semibold">{product.name}</span>
                  <span className="block text-muted-foreground tabular-nums">{money(product.price)}</span>
                  <SwankButton className="mt-3 w-full" onClick={() => onAdd?.(product.id)}>
                    Add to bag
                  </SwankButton>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows
              .filter((row) => !only || new Set(all(row)).size > 1)
              .map((row) => (
                <tr key={row.key} className="border-t border-border/70 transition-opacity duration-300 starting:opacity-0">
                  <th scope="row" className="sticky left-0 bg-background py-4 pr-3 font-normal text-muted-foreground">
                    {row.label}
                  </th>
                  {products.map((product) => {
                    const value = product.values[row.key]
                    const won = wins(row, value)
                    return (
                      <td key={product.id} className="px-3 py-4 tabular-nums">
                        {typeof value === "boolean" ? (
                          value ? (
                            <Check aria-label="Yes" className="size-4.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Minus aria-label="No" className="size-4.5 text-muted-foreground/50" />
                          )
                        ) : (
                          <span className={cn(won && "font-semibold")}>
                            {value}
                            {row.unit && ` ${row.unit}`}
                            {won && (
                              <Badge tone="green" className="ml-2">
                                Best
                              </Badge>
                            )}
                          </span>
                        )}
                      </td>
                    )
                  })}
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
