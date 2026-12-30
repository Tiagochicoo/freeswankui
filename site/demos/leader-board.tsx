import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { LeaderBoard, type LeaderEntry } from "@/components/swank/leader-board"

const names = ["Mina Okoye", "Tom Reed", "Leela Varma", "Ana Beck", "Britt Nyholm", "Ryo Tanabe", "Carla Pinto", "Idris Kaplan", "Romy Keller"]
const first: LeaderEntry[] = [2840, 2715, 2490, 2310, 2180, 1960, 1745, 1690, 1420].map((score, i) => ({
  id: String(i),
  name: names[i],
  score,
  before: [2, 1, 3, 6, 4, 5, 8, 7, 9][i],
}))

export default function Demo() {
  const [entries, setEntries] = React.useState(first)
  const run = () => {
    // Going up counts from the place everyone has now.
    const now = entries.toSorted((a, b) => b.score - a.score).map((entry) => entry.id)
    setEntries(entries.map((entry) => ({ ...entry, before: now.indexOf(entry.id) + 1, score: entry.score + (entry.id === "6" ? 320 : 0) })))
  }
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="text-base font-semibold tracking-[-0.01em]">March running club</h3>
        <SwankButton size="sm" onClick={run}>
          Log a run
        </SwankButton>
      </div>
      <LeaderBoard entries={entries} you="6" top={3} />
    </div>
  )
}
