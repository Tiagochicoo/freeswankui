import * as React from "react"

import { CommentPin } from "@/components/swank/comment-pin"
import { type ThreadComment } from "@/components/swank/comment-thread"

import { HutPage, Scene, sheet } from "../canvas-art"

const threads = [
  {
    id: "a",
    x: 300,
    y: 118,
    comments: [
      { id: "1", author: "Mina Okoye", time: "10:12", body: "Can the price sit above the button? @Ryo" },
      { id: "2", author: "Ryo Tanabe", time: "10:20", body: "Yes, I'll move it today." },
    ],
  },
  { id: "b", x: 176, y: 296, comments: [{ id: "3", author: "Leela Varma", time: "Yesterday", body: "This photo is too dark on phones." }] },
  { id: "c", x: 160, y: 62, resolved: true, comments: [{ id: "4", author: "Tom Reed", time: "Monday", body: "The old logo is still here." }] },
]
export default function Demo() {
  const [pins, setPins] = React.useState<{ id: string; x: number; y: number; resolved?: boolean; comments: ThreadComment[] }[]>(threads)
  const [open, setOpen] = React.useState("a")
  const change = (id: string, next: Partial<(typeof pins)[number]>) => setPins((old) => old.map((pin) => (pin.id === id ? { ...pin, ...next } : pin)))
  return (
    <Scene height={380} className="max-sm:min-h-58">
      {(zoom) => (
        <>
          <div className={`absolute top-6 left-14 h-[332px] w-[544px] overflow-hidden rounded-xl ${sheet}`}>
            <HutPage />
          </div>
          {pins.map((pin) => (
            <CommentPin
              key={pin.id}
              {...pin}
              zoom={Math.max(0.7, zoom)}
              open={open === pin.id}
              onOpenChange={(next) => setOpen(next ? pin.id : "")}
              onMove={(x, y) => change(pin.id, { x, y })}
              onResolve={() => change(pin.id, { resolved: !pin.resolved })}
              onReply={(body) => change(pin.id, { comments: [...pin.comments, { id: crypto.randomUUID(), author: "You", time: "Now", body }] })}
            />
          ))}
        </>
      )}
    </Scene>
  )
}
