"use client"

import * as React from "react"
import { Check, Minus, Plus, ShoppingBag, Tag, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { Collapse } from "@/components/swank/collapse"
import { IconButton } from "@/components/swank/icon-button"
import { ProductArt, type ProductKind } from "@/components/swank/product-art"
import { money } from "@/components/swank/shop-card"
import { cn } from "@/lib/utils"

export type BagLine = { id: string; name: string; note: string; price: number; count: number; kind: ProductKind; color: string }

export function BagDrawer({
  lines,
  onLinesChange,
  freeFrom,
  delivery,
  vouchers = {},
  onCheckout,
  onClose,
  className,
}: {
  lines: BagLine[]
  onLinesChange: (lines: BagLine[]) => void
  /** Delivery is free from this amount. */ freeFrom: number
  delivery: number
  /** Codes and the share they take off, such as { SPRING: 0.1 }. */ vouchers?: Record<string, number>
  onCheckout?: () => void
  onClose?: () => void
  className?: string
}) {
  const [gone, setGone] = React.useState<{ line: BagLine; at: number }>()
  const [code, setCode] = React.useState("")
  const [used, setUsed] = React.useState<string>()
  const [bad, setBad] = React.useState(false)
  const sum = lines.reduce((total, line) => total + line.price * line.count, 0)
  const off = used ? sum * vouchers[used] : 0
  const free = sum >= freeFrom
  const drop = (line: BagLine) => {
    setGone({ line, at: lines.indexOf(line) })
    onLinesChange(lines.filter((other) => other !== line))
  }
  const change = (line: BagLine, count: number) =>
    count ? onLinesChange(lines.map((other) => (other === line ? { ...line, count } : other))) : drop(line)
  return (
    <section
      aria-label="Shopping bag"
      className={cn(
        "mx-auto flex max-h-[calc(100svh-2rem)] min-h-130 w-full max-w-md flex-col overflow-hidden rounded-3xl bg-card text-sm shadow-2xl ring-1 shadow-black/10 ring-border",
        className
      )}
    >
      <header className="flex items-center justify-between px-5 pt-5 pb-4">
        <h2 className="text-lg font-semibold tracking-[-0.02em]">
          Your bag <span className="font-normal text-muted-foreground tabular-nums">{lines.reduce((total, line) => total + line.count, 0)}</span>
        </h2>
        {onClose && (
          <IconButton label="Close" onClick={onClose}>
            <X />
          </IconButton>
        )}
      </header>
      {lines.length > 0 && (
        <div className="px-5 pb-4">
          <p className="text-[13px]">
            {free ? (
              <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <Check aria-hidden className="size-3.5" />
                Delivery is on us
              </span>
            ) : (
              <>
                <span className="font-medium tabular-nums">{money(freeFrom - sum)}</span>{" "}
                <span className="text-muted-foreground">more and delivery is free</span>
              </>
            )}
          </p>
          <span aria-hidden className="mt-2 block h-1.5 overflow-hidden rounded-full bg-foreground/8">
            <span
              className={cn(
                "block h-full rounded-full transition-[width,background-color] duration-500",
                free ? "bg-emerald-600" : "bg-brand-600 dark:bg-brand-500"
              )}
              style={{ width: `${Math.min(100, (sum / freeFrom) * 100)}%` }}
            />
          </span>
        </div>
      )}
      <ul className="min-h-0 flex-1 divide-y divide-border/70 overflow-y-auto border-t border-border/70 px-5">
        {lines.map((line) => (
          <li key={line.id} className="flex gap-4 py-4">
            <span className="size-20 shrink-0 rounded-2xl bg-muted/70 p-1.5">
              <ProductArt kind={line.kind} color={line.color} />
            </span>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex justify-between gap-3">
                <p className="truncate font-medium">{line.name}</p>
                <p className="font-medium tabular-nums">{money(line.price * line.count)}</p>
              </div>
              <p className="truncate text-[13px] text-muted-foreground">{line.note}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex h-8 items-center rounded-lg ring-1 ring-border">
                  <IconButton small label={`One less ${line.name}`} onClick={() => change(line, line.count - 1)}>
                    <Minus />
                  </IconButton>
                  <span className="w-6 text-center text-[13px] tabular-nums">{line.count}</span>
                  <IconButton small label={`One more ${line.name}`} onClick={() => change(line, line.count + 1)}>
                    <Plus />
                  </IconButton>
                </div>
                <button
                  type="button"
                  onClick={() => drop(line)}
                  className="rounded-sm text-[13px] text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        ))}
        {lines.length === 0 && (
          <li className="flex h-full min-h-64 flex-col items-center justify-center text-center">
            <ShoppingBag aria-hidden className="size-9 text-muted-foreground/50" strokeWidth={1.5} />
            <p className="mt-3 font-medium">Nothing in here yet</p>
            <p className="mt-1 text-muted-foreground">It weighs very little, though.</p>
          </li>
        )}
      </ul>
      <Collapse open={!!gone}>
        <p role="status" className="mx-5 mb-3 flex items-center gap-2 rounded-xl bg-foreground px-3.5 py-2.5 text-[13px] text-background">
          <span className="min-w-0 flex-1 truncate">{gone?.line.name} removed</span>
          <button
            type="button"
            onClick={() => {
              if (gone) onLinesChange([...lines.slice(0, gone.at), gone.line, ...lines.slice(gone.at)])
              setGone(undefined)
            }}
            className="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Put it back
          </button>
          <button
            type="button"
            aria-label="Dismiss"
            onClick={() => setGone(undefined)}
            className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X aria-hidden className="size-3.5" />
          </button>
        </p>
      </Collapse>
      {lines.length > 0 && (
        <footer className="space-y-3 border-t border-border/70 bg-muted/30 p-5">
          {used ? (
            <p className="flex items-center gap-2 text-[13px]">
              <Tag aria-hidden className="size-3.5 text-emerald-700 dark:text-emerald-400" />
              {used} takes off {Math.round(vouchers[used] * 100)}%
              <button
                type="button"
                onClick={() => setUsed(undefined)}
                className="ml-auto rounded-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                Remove code
              </button>
            </p>
          ) : (
            Object.keys(vouchers).length > 0 && (
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  const key = code.trim().toUpperCase()
                  if (key in vouchers) {
                    setUsed(key)
                    setCode("")
                    setBad(false)
                  } else setBad(true)
                }}
              >
                <div className="flex gap-2">
                  <input
                    aria-label="Voucher code"
                    aria-invalid={bad}
                    placeholder="Voucher code"
                    value={code}
                    onChange={(event) => {
                      setCode(event.target.value)
                      setBad(false)
                    }}
                    className="h-9 min-w-0 flex-1 rounded-xl bg-background px-3 uppercase ring-1 ring-border outline-none placeholder:normal-case focus:ring-2 focus:ring-ring aria-invalid:ring-red-500 dark:bg-input/30"
                  />
                  <SwankButton type="submit" className="h-9" disabled={!code.trim()}>
                    Apply
                  </SwankButton>
                </div>
                {bad && (
                  <p role="alert" className="mt-1.5 text-[13px] text-red-700 dark:text-red-400">
                    We do not know that code
                  </p>
                )}
              </form>
            )
          )}
          <dl className="space-y-1.5 text-muted-foreground tabular-nums">
            <div className="flex justify-between">
              <dt>Items</dt>
              <dd>{money(sum)}</dd>
            </div>
            {off > 0 && (
              <div className="flex justify-between text-emerald-700 dark:text-emerald-400">
                <dt>Voucher</dt>
                <dd>-{money(off)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Delivery</dt>
              <dd>{free ? "Free" : money(delivery)}</dd>
            </div>
            <div className="flex justify-between pt-1.5 text-base font-semibold text-foreground">
              <dt>Total</dt>
              <dd>{money(sum - off + (free ? 0 : delivery))}</dd>
            </div>
          </dl>
          <SwankButton size="lg" variant="primary" className="h-11 w-full" onClick={onCheckout}>
            Check out
          </SwankButton>
        </footer>
      )}
    </section>
  )
}
