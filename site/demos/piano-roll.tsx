import * as React from "react"

import { PianoRoll, type RollNote } from "@/components/swank/piano-roll"

const tune: [number, number, number][] = [
  [64, 0, 2],
  [67, 2, 2],
  [72, 4, 3],
  [71, 7, 1],
  [69, 8, 4],
  [67, 12, 2],
  [69, 14, 2],
  [65, 16, 2],
  [69, 18, 2],
  [74, 20, 3],
  [72, 23, 1],
  [71, 24, 6],
  [60, 0, 8],
  [62, 16, 8],
]

export default function Demo() {
  const [notes, setNotes] = React.useState<RollNote[]>(tune.map(([key, start, length], i) => ({ id: String(i), key, start, length })))
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <PianoRoll value={notes} onValueChange={setNotes} />
    </div>
  )
}
