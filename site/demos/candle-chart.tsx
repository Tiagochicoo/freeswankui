import { type Candle, CandleChart } from "@/components/swank/candle-chart"

// Made-up prices that wander a little each day.
const candles: Candle[] = (() => {
  let price = 84
  const list: Candle[] = []
  for (let i = 0; list.length < 180; i++) {
    const date = new Date(Date.UTC(2026, 6, 1 + i))
    if ([0, 6].includes(date.getUTCDay())) continue
    const roll = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1) - 0
    const open = price
    price = Math.max(40, price * (1 + roll(1) * 0.021 + Math.sin(i / 19) * 0.005 + 0.0006))
    list.push({
      time: date.toISOString().slice(0, 10),
      open,
      close: price,
      high: Math.max(open, price) * (1 + Math.abs(roll(2)) * 0.012),
      low: Math.min(open, price) * (1 - Math.abs(roll(3)) * 0.012),
      volume: 400 + Math.abs(roll(4)) * 900 + Math.abs(price - open) * 260,
    })
  }
  return list
})()

export default function Demo() {
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold tracking-[-0.01em]">Alder Paper Mills</h3>
        <p className="text-xs text-muted-foreground">Made-up company and prices</p>
      </div>
      <CandleChart label="Daily price of Alder Paper Mills" candles={candles} marks={[{ price: candles[150].close, label: "You paid" }]} />
    </div>
  )
}
