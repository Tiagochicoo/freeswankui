import * as React from "react"
import { Pause, Plane } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasObject } from "@/components/swank/canvas-object"

import { Photo, Scene, sheet } from "../canvas-art"

const start = [
  { id: "photo", label: "Photo of the lake", x: 372, y: 34, width: 188, height: 212, tilt: 3 },
  { id: "plan", label: "Launch plan", x: 44, y: 44, width: 232, height: 142, tilt: 0 },
  { id: "ticket", label: "Boarding pass", x: 96, y: 218, width: 280, height: 104, tilt: -2 },
  { id: "music", label: "Now playing", x: 436, y: 268, width: 200, height: 60, tilt: 0 },
]
export default function Demo() {
  const [items, setItems] = React.useState(start)
  const [selected, setSelected] = React.useState("ticket")
  return (
    <Scene crop={{ x: 34, width: 538 }}>
      <CanvasGrid />
      {items.map(({ id, ...item }) => (
        <CanvasObject
          key={id}
          {...item}
          selected={selected === id}
          onSelect={() => setSelected(id)}
          onMove={(x, y) => setItems((old) => old.map((one) => (one.id === id ? { ...one, x, y } : one)))}
          className={id === "photo" ? "rounded-[3px]" : id === "ticket" ? "rounded-2xl" : "rounded-xl"}
        >
          {id === "photo" && (
            <div className={`flex size-full flex-col rounded-[3px] p-2.5 pb-0 ${sheet}`}>
              <div className="min-h-0 flex-1 overflow-hidden rounded-[1px]">
                <Photo name="lake" />
              </div>
              <p className="py-2 text-center text-xs font-medium text-neutral-700">First swim, 6 May</p>
            </div>
          )}
          {id === "plan" && (
            <div className="size-full rounded-xl bg-card p-4 text-[13px] text-card-foreground shadow-md ring-1 ring-border">
              <p className="font-medium">Launch plan</p>
              <p className="mt-1 leading-5 text-muted-foreground">Ship the beta to forty teams, then open the waitlist.</p>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full w-[65%] rounded-full bg-emerald-600 dark:bg-emerald-500" />
              </div>
              <p className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums">
                26 of 40 teams <span>65%</span>
              </p>
            </div>
          )}
          {id === "ticket" && (
            <div className="flex size-full overflow-hidden rounded-2xl bg-linear-to-br from-[#28527a] to-[#17324d] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_10px_22px_-10px_rgb(0_0_0/0.5)]">
              <div className="flex flex-1 flex-col justify-between p-4">
                <p className="text-[11px] text-white/75">Thursday 14 May, 09:40</p>
                <p className="flex items-center gap-3 text-[26px] leading-none font-semibold tracking-[-0.03em]">
                  LIS <Plane aria-hidden className="size-4 rotate-45 text-white/70" /> CPH
                </p>
                <p className="text-[11px] text-white/75">Tom Reed</p>
              </div>
              <div className="flex w-20 flex-col items-center justify-center gap-1 border-l border-dashed border-white/35">
                <span className="text-[11px] text-white/75">Seat</span>
                <span className="text-xl font-semibold tabular-nums">12A</span>
              </div>
            </div>
          )}
          {id === "music" && (
            <div className="flex size-full items-center gap-2.5 rounded-xl bg-card p-2 text-[13px] text-card-foreground shadow-md ring-1 ring-border">
              <div className="size-11 shrink-0 overflow-hidden rounded-lg">
                <Photo name="bay" />
              </div>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">Slow Tide</span>
                <span className="block truncate text-xs text-muted-foreground">Marlow Fen</span>
              </span>
              <Pause aria-hidden className="mr-2 size-4 shrink-0" fill="currentColor" strokeWidth={0} />
            </div>
          )}
        </CanvasObject>
      ))}
    </Scene>
  )
}
