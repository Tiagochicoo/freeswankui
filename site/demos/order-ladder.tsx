import * as React from "react"

import { type LadderLevel, OrderLadder } from "@/components/swank/order-ladder"

const side = (from: number, dir: number, seed: number): LadderLevel[] =>
  Array.from({ length: 40 }, (_, i) => ({
    price: Number((from + dir * i * 0.01).toFixed(2)),
    amount: 2 + Math.abs(Math.sin(i * 1.9 + seed)) * 14 + i * 0.5,
  }))

export default function Demo() {
  const [bids, setBids] = React.useState(() => side(48.12, -1, 1))
  const [asks, setAsks] = React.useState(() => side(48.15, 1, 4))
  const [picked, setPicked] = React.useState<string>()
  React.useEffect(() => {
    // A made-up market that changes a few amounts now and then.
    const nudge = (levels: LadderLevel[]) =>
      levels.map((level) => (Math.random() < 0.12 ? { ...level, amount: Math.max(0.5, level.amount * (0.6 + Math.random() * 0.9)) } : level))
    const timer = setInterval(() => {
      setBids(nudge)
      setAsks(nudge)
    }, 900)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="w-full max-w-xs">
      <OrderLadder
        bids={bids}
        asks={asks}
        last={48.14}
        move="up"
        rows={6}
        unit="ALD"
        onPick={(price, way) => setPicked(`${way === "buy" ? "Buy" : "Sell"} at ${price.toFixed(2)}`)}
      />
      <p role="status" className="mt-3 text-center text-[13px] text-muted-foreground">
        {picked ?? "Made-up orders. Press a price to use it."}
      </p>
    </div>
  )
}
