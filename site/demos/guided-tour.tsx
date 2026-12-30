import * as React from "react"
import { CloudRain, Plus } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { GuidedTour } from "@/components/swank/guided-tour"
import { cn } from "@/lib/utils"

const beds = [
  { name: "Tomatoes", note: "Water today", level: 28 },
  { name: "Basil", note: "All good", level: 74 },
  { name: "Peppers", note: "All good", level: 61 },
]

export default function Demo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="w-full max-w-lg rounded-2xl bg-card p-4 text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex items-center gap-2">
        <h3 className="mr-auto text-sm font-semibold">Greenhouse 2</h3>
        <SwankButton size="sm" variant="primary" onClick={() => setOpen(true)}>
          Show me around
        </SwankButton>
        <SwankButton size="sm" data-tour="add">
          <Plus /> Add a bed
        </SwankButton>
      </div>
      <ul data-tour="beds" className="mt-4 grid gap-2 sm:grid-cols-3">
        {beds.map((bed) => (
          <li key={bed.name} className="rounded-xl p-3 ring-1 ring-border/70">
            <span className="block font-medium">{bed.name}</span>
            <span className="text-xs text-muted-foreground">{bed.note}</span>
            <span className="mt-3 block h-1.5 rounded-full bg-foreground/8">
              <span className={cn("block h-full rounded-full", bed.level < 40 ? "bg-amber-500" : "bg-sky-500")} style={{ width: `${bed.level}%` }} />
            </span>
          </li>
        ))}
      </ul>
      <p data-tour="weather" className="mt-2 flex items-center gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-muted-foreground">
        <CloudRain aria-hidden className="size-4" /> Rain from 16:00, so the roof closes by itself.
      </p>
      <GuidedTour
        open={open}
        onClose={() => setOpen(false)}
        finishLabel="Start growing"
        steps={[
          { target: "[data-tour=beds]", title: "Your beds", text: "The bar shows how moist the soil is. It turns amber when a bed gets thirsty." },
          { target: "[data-tour=weather]", title: "Weather", text: "We check the forecast every hour and move the roof for you." },
          { target: "[data-tour=add]", title: "Add more beds", text: "Pick a plant and we suggest how often to water it." },
        ]}
      />
    </div>
  )
}
