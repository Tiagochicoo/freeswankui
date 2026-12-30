import * as React from "react"

import { CupBracket, type CupTeam } from "@/components/swank/cup-bracket"

const teams: CupTeam[] = [
  { id: "elm", name: "Elmbridge", short: "EL", seed: 1 },
  { id: "sal", name: "Saltmarsh", short: "SA", seed: 8 },
  { id: "tow", name: "Tower Lane", short: "TL", seed: 4 },
  { id: "mil", name: "Millbrook", short: "MI", seed: 5 },
  { id: "red", name: "Red Hill", short: "RH", seed: 3 },
  { id: "oak", name: "Oakhurst", short: "OA", seed: 6 },
  { id: "por", name: "Port Vane", short: "PV", seed: 2 },
  { id: "win", name: "Windle Town", short: "WT", seed: 7 },
]

export default function Demo() {
  const [picks, setPicks] = React.useState<Record<string, string>>({ "0-3": "win", "1-0": "mil" })
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <CupBracket teams={teams} scores={{ "0-0": [3, 1], "0-1": [0, 2] }} value={picks} onValueChange={setPicks} />
    </div>
  )
}
