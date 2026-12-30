import * as React from "react"
import { ThumbsUp } from "lucide-react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { type NoteColor, StickyNote } from "@/components/swank/sticky-note"

import { Scene } from "../canvas-art"

const start = [
  { id: "a", x: 36, y: 34, tilt: -2, color: "yellow", author: "Mina", votes: 5, text: "People skip the tour" },
  {
    id: "b",
    x: 236,
    y: 26,
    tilt: 1.5,
    color: "pink",
    author: "Ryo",
    votes: 8,
    text: "Six of nine never opened the second step, so put the first task on the home screen",
  },
  { id: "c", x: 452, y: 46, tilt: -1, color: "blue", author: "Leela", votes: 3, text: "Try a sample project instead of an empty one" },
  { id: "d", x: 132, y: 186, tilt: 1, color: "green", author: "Tom", votes: 2, text: "Ask again in a week" },
  { id: "e", x: 352, y: 188, tilt: -2.5, color: "violet", author: "Carla", votes: 6, text: "Where do I invite my team?" },
] satisfies { id: string; x: number; y: number; tilt: number; color: NoteColor; author: string; votes: number; text: string }[]
export default function Demo() {
  const [notes, setNotes] = React.useState(start)
  const [selected, setSelected] = React.useState("")
  const [mine, setMine] = React.useState(["b"])
  const change = (id: string, next: Partial<(typeof start)[number]>) =>
    setNotes((old) => old.map((note) => (note.id === id ? { ...note, ...next } : note)))
  return (
    <Scene crop={{ x: 16, width: 400 }}>
      <CanvasGrid />
      {notes.map(({ votes, ...note }) => (
        <StickyNote
          key={note.id}
          {...note}
          width={156}
          height={148}
          selected={selected === note.id}
          onSelect={() => setSelected(note.id)}
          onMove={(x, y) => change(note.id, { x, y })}
          onTextChange={(text) => change(note.id, { text })}
          footer={
            <button
              type="button"
              aria-pressed={mine.includes(note.id)}
              aria-label={`Vote for this note, ${votes} votes`}
              onClick={() => {
                setMine((old) => (old.includes(note.id) ? old.filter((id) => id !== note.id) : [...old, note.id]))
                change(note.id, { votes: votes + (mine.includes(note.id) ? -1 : 1) })
              }}
              className="relative flex h-6 items-center gap-1 rounded-full bg-black/8 px-2 font-medium tabular-nums outline-none after:absolute after:-inset-1 hover:bg-black/14 focus-visible:ring-2 focus-visible:ring-current aria-pressed:bg-black/75 aria-pressed:text-white dark:bg-white/12 dark:hover:bg-white/20 dark:aria-pressed:bg-white/85 dark:aria-pressed:text-black"
            >
              <ThumbsUp aria-hidden className="size-3" />
              {votes}
            </button>
          }
        />
      ))}
    </Scene>
  )
}
