import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { LiveFeed } from "@/components/swank/live-feed"

const events = [
  { who: "Carla", what: "approved the budget", color: "bg-indigo-500" },
  { who: "Tom", what: "uploaded 12 photos", color: "bg-rose-500" },
  { who: "Aiko", what: "closed three tickets", color: "bg-emerald-500" },
  { who: "Sam", what: "started a review", color: "bg-amber-500" },
  { who: "Lea", what: "joined the project", color: "bg-sky-500" },
]

export default function Demo() {
  const [count, setCount] = React.useState(4)
  useEvery(1900, true, () => setCount((now) => now + 1))
  const items = Array.from({ length: 4 }, (_, i) => count - i).map((id) => {
    const event = events[id % events.length]
    return {
      id,
      content: (
        <div className="flex items-center gap-3 rounded-2xl bg-card p-3 text-sm shadow-sm ring-1 ring-border">
          <span className={`flex size-9 items-center justify-center rounded-xl font-medium text-white ${event.color}`}>{event.who[0]}</span>
          <p><b className="font-medium">{event.who}</b> <span className="text-muted-foreground">{event.what}</span></p>
        </div>
      ),
    }
  })
  return <LiveFeed items={items} className="h-68 w-full max-w-xs" />
}
