import * as React from "react"

import { type Lineup, type LineupPlayer, type LineupRole, TeamLineup } from "@/components/swank/team-lineup"

const player = (number: number, name: string, role: LineupRole, out?: string): LineupPlayer => ({ id: `p${number}`, name, number, role, out })
const squad = [
  player(1, "Ryo Tanabe", "keeper"),
  player(3, "Tom Reed", "back"),
  player(4, "Idris Kaplan", "back"),
  player(5, "Pau Serra", "back"),
  player(2, "Finn Moss", "back"),
  player(8, "Milo Hart", "middle"),
  player(6, "Jonas Lund", "middle"),
  player(14, "Theo Marsh", "middle"),
  player(11, "Ravi Sen", "front"),
  player(9, "Leo Costa", "front"),
  player(16, "Axel Berg", "middle"),
  player(12, "Hugo Vance", "keeper"),
  player(7, "Nico Ferri", "front"),
  player(15, "Sami Aho", "back"),
  player(10, "Dario Cole", "middle", "Injured"),
]

export default function Demo() {
  const [lineup, setLineup] = React.useState<Lineup>({ formation: "4-3-3", spots: squad.slice(0, 11).map((one) => one.id) })
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <TeamLineup players={squad} value={lineup} onValueChange={setLineup} />
    </div>
  )
}
