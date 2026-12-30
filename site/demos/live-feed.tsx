import * as React from "react"
import { Check, Eye, ImagePlus, UserPlus, Wallet } from "lucide-react"

import { useEvery } from "@/components/swank/letters"
import { LiveFeed } from "@/components/swank/live-feed"

const events = [
  { who: "Carla Pinto", what: "approved the budget", icon: Wallet, face: "bg-indigo-600", mark: "bg-indigo-600" },
  { who: "Tom Reed", what: "uploaded 12 photos", icon: ImagePlus, face: "bg-rose-700", mark: "bg-rose-600" },
  { who: "Ana Beck", what: "closed three tickets", icon: Check, face: "bg-emerald-800", mark: "bg-emerald-700" },
  { who: "Ryo Tanabe", what: "started a review", icon: Eye, face: "bg-amber-800", mark: "bg-amber-700" },
  { who: "Leela Varma", what: "joined the project", icon: UserPlus, face: "bg-sky-800", mark: "bg-sky-700" },
]

export default function Demo() {
  const [count, setCount] = React.useState(5)
  useEvery(1900, true, () => setCount((now) => now + 1))
  const items = Array.from({ length: 5 }, (_, i) => count - i).map((id, i) => {
    const { icon: Icon, ...event } = events[id % events.length]
    return {
      id,
      content: (
        <div className="flex items-center gap-3 rounded-2xl bg-card p-3 text-sm shadow-[0_1px_2px_rgb(0_0_0/0.06),0_8px_18px_-10px_rgb(0_0_0/0.2)] ring-1 ring-border">
          <span className={`relative flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white ${event.face}`}>
            {event.who.split(" ").map((part) => part[0])}
            <span className={`absolute -right-1.5 -bottom-1 flex size-4 items-center justify-center rounded-full ring-2 ring-card ${event.mark}`}><Icon aria-hidden className="size-2.5" strokeWidth={3} /></span>
          </span>
          <p className="min-w-0 flex-1 truncate"><b className="font-medium">{event.who}</b> <span className="text-muted-foreground">{event.what}</span></p>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{i ? `${i * 2}s` : "Now"}</span>
        </div>
      ),
    }
  })
  return <LiveFeed items={items} max={5} className="h-80 w-full max-w-sm" />
}
