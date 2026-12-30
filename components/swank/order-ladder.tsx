"use client"

import * as React from "react"
import { ArrowDown, ArrowUp } from "lucide-react"

import { MenuSelect } from "@/components/swank/menu-select"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { cn } from "@/lib/utils"

export type LadderLevel = { price: number; amount: number }

export type OrderLadderProps = {
  /** Offers to buy, best price first. */
  bids: LadderLevel[]
  /** Offers to sell, best price first. */
  asks: LadderLevel[]
  /** The last price something was traded at. */
  last: number
  /** Where the last trade went compared to the one before. */
  move?: "up" | "down"
  /** How many prices to show on each side. */
  rows?: number
  /** Joins prices into steps of this size. The person can pick a larger one. */
  steps?: number[]
  /** Called with the price someone presses. */
  onPick?: (price: number, side: "buy" | "sell") => void
  /** What is traded, such as "ALD". */
  unit?: string
  className?: string
}

/** Adds up levels that fall in the same step. */
export function groupLevels(levels: LadderLevel[], step: number, side: "buy" | "sell") {
  const groups = new Map<number, number>()
  for (const { price, amount } of levels) {
    const at = (side === "buy" ? Math.floor(price / step + 1e-6) : Math.ceil(price / step - 1e-6)) * step
    const key = Number(at.toFixed(6))
    groups.set(key, (groups.get(key) ?? 0) + amount)
  }
  let sum = 0
  return [...groups].sort((a, b) => (side === "buy" ? b[0] - a[0] : a[0] - b[0])).map(([price, amount]) => ({ price, amount, sum: (sum += amount) }))
}

/** A row that lights up for a moment when its amount changes. */
function LadderRow({
  price,
  amount,
  sum,
  most,
  side,
  digits,
  onPick,
}: {
  price: number
  amount: number
  sum: number
  most: number
  side: "buy" | "sell"
  digits: number
  onPick?: OrderLadderProps["onPick"]
}) {
  const flash = React.useRef<HTMLSpanElement>(null)
  const old = React.useRef(amount)
  React.useEffect(() => {
    if (Math.abs(old.current - amount) > 1e-9) flash.current?.animate([{ opacity: 0.22 }, { opacity: 0 }], { duration: 600, easing: "ease-out" })
    old.current = amount
  }, [amount])
  const buy = side === "buy"
  return (
    <li>
      <button
        type="button"
        disabled={!onPick}
        aria-label={`${buy ? "Buyers" : "Sellers"} at ${price.toFixed(digits)}, ${amount.toFixed(2)}`}
        onClick={() => onPick?.(price, buy ? "sell" : "buy")}
        className="group relative grid h-7 w-full grid-cols-3 items-center px-3 text-right text-xs tabular-nums outline-none enabled:cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        <span
          aria-hidden
          className={cn("absolute inset-y-px right-0 transition-[width] duration-300", buy ? "bg-emerald-500/14" : "bg-red-500/12")}
          style={{ width: `${(sum / most) * 100}%` }}
        />
        <span
          aria-hidden
          className={cn("absolute inset-y-px right-0 transition-[width] duration-300", buy ? "bg-emerald-500/20" : "bg-red-500/18")}
          style={{ width: `${(amount / most) * 100}%` }}
        />
        <span ref={flash} aria-hidden className="absolute inset-0 bg-foreground opacity-0" />
        <span
          className={cn(
            "relative text-left font-semibold group-enabled:group-hover:underline",
            buy ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"
          )}
        >
          {price.toFixed(digits)}
        </span>
        <span className="relative">{amount.toFixed(2)}</span>
        <span className="relative text-muted-foreground">{sum.toFixed(1)}</span>
      </button>
    </li>
  )
}

export function OrderLadder({ bids, asks, last, move, rows = 8, steps = [0.01, 0.05, 0.1], onPick, unit = "units", className }: OrderLadderProps) {
  const [step, setStep] = React.useState(steps[0])
  const [view, setView] = React.useState<"List" | "Curve">("List")
  const digits = Math.max(0, Math.ceil(-Math.log10(steps[0])))
  const buy = groupLevels(bids, step, "buy")
  const sell = groupLevels(asks, step, "sell")
  const most = Math.max(buy[Math.min(rows, buy.length) - 1]?.sum ?? 0, sell[Math.min(rows, sell.length) - 1]?.sum ?? 0, 1e-9)
  const gap = asks[0] && bids[0] ? asks[0].price - bids[0].price : 0
  const [allBuy, allSell] = [buy.at(-1)?.sum ?? 0, sell.at(-1)?.sum ?? 0]
  const share = allBuy / Math.max(1e-9, allBuy + allSell)
  const middle = asks[0] && bids[0] ? (asks[0].price + bids[0].price) / 2 : last
  const reach = Math.max(middle - (buy.at(-1)?.price ?? middle), (sell.at(-1)?.price ?? middle) - middle) || 1
  const curve = (levels: typeof buy, dir: number) => {
    const high = Math.max(allBuy, allSell)
    let path = `M150 180`
    let before = 180
    for (const { price, sum } of levels) {
      const x = 150 + (dir * Math.abs(price - middle) * 150) / reach
      path += ` L${x.toFixed(1)} ${before.toFixed(1)}`
      before = 180 - (sum / high) * 165
      path += ` L${x.toFixed(1)} ${before.toFixed(1)}`
    }
    return `${path} L${150 + dir * 150} ${before.toFixed(1)} L${150 + dir * 150} 180 Z`
  }
  return (
    <section
      aria-label="Open orders"
      className={cn("w-full overflow-hidden rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70", className)}
    >
      <div className="flex items-center justify-between gap-2 p-2.5">
        <SegmentedControl label="View" options={["List", "Curve"]} value={view} onValueChange={setView} />
        <MenuSelect
          label="Price steps"
          value={String(step)}
          onValueChange={(next) => setStep(Number(next))}
          options={steps.map((one) => ({ value: String(one), label: one.toFixed(digits) }))}
        />
      </div>
      {view === "List" ? (
        <>
          <div aria-hidden className="grid grid-cols-3 px-3 pb-1 text-right text-xs text-muted-foreground">
            <span className="text-left">Price</span>
            <span>Amount, {unit}</span>
            <span>Sum</span>
          </div>
          <ul aria-label="Sellers">
            {sell
              .slice(0, rows)
              .toReversed()
              .map((level) => (
                <LadderRow key={level.price} {...level} most={most} side="sell" digits={digits} onPick={onPick} />
              ))}
          </ul>
        </>
      ) : (
        <svg
          viewBox="0 0 300 180"
          role="img"
          aria-label={`Buyers wait for ${allBuy.toFixed(0)} and sellers for ${allSell.toFixed(0)}`}
          preserveAspectRatio="none"
          className="block w-full"
          style={{ height: rows * 56 + 20 }}
        >
          <path d={curve(buy, -1)} strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="fill-emerald-500/18 stroke-emerald-600" />
          <path d={curve(sell, 1)} strokeWidth={1.5} vectorEffect="non-scaling-stroke" className="fill-red-500/16 stroke-red-600" />
        </svg>
      )}
      <div className="my-1 flex items-center justify-between gap-2 bg-muted/50 px-3 py-2">
        <p
          className={cn(
            "flex items-center gap-1 text-lg font-semibold tracking-[-0.02em] tabular-nums",
            move === "up" ? "text-emerald-700 dark:text-emerald-400" : move === "down" && "text-red-700 dark:text-red-400"
          )}
        >
          {last.toFixed(digits)}
          {move === "up" ? (
            <ArrowUp aria-label="up" className="size-4" />
          ) : move === "down" ? (
            <ArrowDown aria-label="down" className="size-4" />
          ) : null}
        </p>
        <p className="text-xs text-muted-foreground tabular-nums">
          Gap {gap.toFixed(digits)}, {((gap / middle) * 100).toFixed(2)}%
        </p>
      </div>
      {view === "List" && (
        <ul aria-label="Buyers">
          {buy.slice(0, rows).map((level) => (
            <LadderRow key={level.price} {...level} most={most} side="buy" digits={digits} onPick={onPick} />
          ))}
        </ul>
      )}
      <div className="p-3 pt-2.5">
        <div aria-hidden className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
          <span className="bg-emerald-500 transition-[flex-grow] duration-300" style={{ flexGrow: share }} />
          <span className="bg-red-500 transition-[flex-grow] duration-300" style={{ flexGrow: 1 - share }} />
        </div>
        <p className="mt-1.5 flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{Math.round(share * 100)}% buyers</span>
          <span>{100 - Math.round(share * 100)}% sellers</span>
        </p>
      </div>
    </section>
  )
}
