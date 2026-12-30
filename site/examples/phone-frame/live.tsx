import * as React from "react"
import { Minus, Plus } from "lucide-react"

import { PhoneFrame } from "@/components/swank/phone-frame"

export default function Example() {
  const [guests, setGuests] = React.useState(2)
  return (
    <PhoneFrame turn={-14} finish="black" time="19:30" className="w-56">
      <div className="flex h-full flex-col px-5 pt-16 pb-6">
        <h2 className="text-xl font-semibold tracking-tight">Table for {guests}</h2>
        <p className="mt-1 text-xs text-muted-foreground">Friday at 19:30, by the window</p>
        <div className="mt-6 flex items-center justify-between rounded-2xl bg-muted p-2">
          <button type="button" aria-label="Fewer guests" disabled={guests === 1} onClick={() => setGuests(guests - 1)} className="flex size-9 items-center justify-center rounded-xl bg-background shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"><Minus className="size-4" /></button>
          <span aria-live="polite" className="text-lg font-semibold tabular-nums">{guests}</span>
          <button type="button" aria-label="More guests" disabled={guests === 8} onClick={() => setGuests(guests + 1)} className="flex size-9 items-center justify-center rounded-xl bg-background shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"><Plus className="size-4" /></button>
        </div>
        <button type="button" className="mt-auto h-11 rounded-2xl bg-primary text-sm font-medium text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Book the table</button>
      </div>
    </PhoneFrame>
  )
}
