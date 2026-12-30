import * as React from "react"
import { Bookmark, CircleUser, Mountain, Plus, Users } from "lucide-react"

import { BottomBar } from "@/components/swank/bottom-bar"

const trails = [
  { name: "Heron Marsh", note: "4.2 km, flat", when: "1h 05" },
  { name: "Old Quarry Rim", note: "7.8 km, steep", when: "2h 40" },
  { name: "Mill Stream", note: "3.1 km, shade", when: "0h 50" },
]

export default function Demo() {
  const [tab, setTab] = React.useState("trails")
  const [saved, setSaved] = React.useState(3)
  return (
    <div className="flex h-96 w-full max-w-80 flex-col overflow-hidden rounded-[2rem] bg-background text-[13px] shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] ring-1 ring-border">
      <div className="min-h-0 flex-1 overflow-hidden px-5 pt-6">
        <h3 className="text-xl font-semibold tracking-[-0.02em] first-letter:uppercase">{tab === "you" ? "Your walks" : tab}</h3>
        <ul className="mt-3 divide-y divide-border/70">
          {trails.map((trail) => (
            <li key={trail.name} className="flex items-center gap-3 py-3">
              <span className="flex-1">
                <span className="block font-medium">{trail.name}</span>
                <span className="text-xs text-muted-foreground">{trail.note}</span>
              </span>
              <span className="text-xs text-muted-foreground tabular-nums">{trail.when}</span>
            </li>
          ))}
        </ul>
      </div>
      <BottomBar
        label="Main"
        value={tab}
        onValueChange={setTab}
        items={[
          { value: "trails", label: "Trails", icon: <Mountain /> },
          { value: "saved", label: "Saved", icon: <Bookmark />, badge: saved },
          { value: "friends", label: "Friends", icon: <Users />, badge: true },
          { value: "you", label: "You", icon: <CircleUser /> },
        ]}
        action={{ label: "Save a trail", icon: <Plus />, onPress: () => setSaved(saved + 1) }}
      />
    </div>
  )
}
