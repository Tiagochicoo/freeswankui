import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { type NoteColor, StickyNote } from "@/components/swank/sticky-note"

const start = [
  { id: "a", x: 32, y: 44, tilt: -2, color: "yellow", author: "Mina", text: "People skip the tour" },
  {
    id: "b",
    x: 222,
    y: 30,
    tilt: 1.5,
    color: "pink",
    author: "Kenji",
    text: "Six of nine never opened the second step, so put the first task on the home screen",
  },
  { id: "c", x: 414, y: 56, tilt: -1, color: "blue", author: "Priya", text: "Try a sample project instead of an empty one" },
] satisfies { id: string; x: number; y: number; tilt: number; color: NoteColor; author: string; text: string }[]
export default function Demo() {
  const [notes, setNotes] = React.useState(start)
  const [selected, setSelected] = React.useState("")
  const change = (id: string, next: Partial<(typeof start)[number]>) =>
    setNotes((old) => old.map((note) => (note.id === id ? { ...note, ...next } : note)))
  return (
    <div className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid />
      {notes.map((note) => (
        <StickyNote
          key={note.id}
          {...note}
          selected={selected === note.id}
          onSelect={() => setSelected(note.id)}
          onMove={(x, y) => change(note.id, { x, y })}
          onTextChange={(text) => change(note.id, { text })}
        />
      ))}
    </div>
  )
}
