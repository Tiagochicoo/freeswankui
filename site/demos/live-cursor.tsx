import * as React from "react"

import { LiveCursor } from "@/components/swank/live-cursor"

const stops = [
  [40, 30],
  [170, 70],
  [110, 120],
  [230, 30],
]
export default function Demo() {
  const [at, setAt] = React.useState(0)
  React.useEffect(() => {
    const timer = setInterval(() => setAt((old) => old + 1), 1400)
    return () => clearInterval(timer)
  }, [])
  const [a, b] = [stops[at % 4], stops[(at + 2) % 4]]
  return (
    <div className="relative h-44 w-full max-w-sm overflow-hidden rounded-xl bg-muted/40 ring-1 ring-border">
      <LiveCursor name="Priya" color="#7c3aed" x={a[0]} y={a[1]} />
      <LiveCursor name="Kenji" color="#c2410c" x={b[0]} y={b[1]} message="Looks good!" />
    </div>
  )
}
