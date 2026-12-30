import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CommentPin } from "@/components/swank/comment-pin"
import { type ThreadComment } from "@/components/swank/comment-thread"

const threads = [
  {
    id: "a",
    x: 36,
    y: 62,
    comments: [
      { id: "1", author: "Mina Okoye", time: "10:12", body: "Can the price sit above the button? @Kenji" },
      { id: "2", author: "Kenji Mori", time: "10:20", body: "Yes, I'll move it today." },
    ],
  },
  { id: "b", x: 392, y: 118, comments: [{ id: "3", author: "Priya Nair", time: "Yesterday", body: "This photo is too dark on phones." }] },
  { id: "c", x: 520, y: 220, resolved: true, comments: [{ id: "4", author: "Tom Reed", time: "Monday", body: "Typo in the footer." }] },
]
export default function Demo() {
  const [pins, setPins] = React.useState<{ id: string; x: number; y: number; resolved?: boolean; comments: ThreadComment[] }[]>(threads)
  const [open, setOpen] = React.useState("a")
  const change = (id: string, next: Partial<(typeof pins)[number]>) => setPins((old) => old.map((pin) => (pin.id === id ? { ...pin, ...next } : pin)))
  return (
    <div className="relative mx-auto h-80 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {pins.map((pin) => (
        <CommentPin
          key={pin.id}
          {...pin}
          open={open === pin.id}
          onOpenChange={(next) => setOpen(next ? pin.id : "")}
          onMove={(x, y) => change(pin.id, { x, y })}
          onResolve={() => change(pin.id, { resolved: !pin.resolved })}
          onReply={(body) => change(pin.id, { comments: [...pin.comments, { id: crypto.randomUUID(), author: "You", time: "Now", body }] })}
        />
      ))}
    </div>
  )
}
