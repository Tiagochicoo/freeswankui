import * as React from "react"

import { HandoffGantt } from "@/components/swank/handoff-gantt"

export default function Demo() {
  const [selected, setSelected] = React.useState<string>()
  return (
    <HandoffGantt
      className="rounded-2xl bg-card ring-1 ring-border"
      label="Gym openings"
      start={0}
      end={30}
      ticks={[0, 7, 14, 21, 28]}
      formatTick={(day) => (day ? `Week ${day / 7 + 1}` : "Today")}
      resultLabel="Doors open"
      selected={selected}
      onSelect={setSelected}
      groups={[
        {
          title: "Waiting on the wall crew",
          rows: [
            {
              id: "a",
              label: "Brickyard",
              detail: "Ghent",
              promised: [0, 20],
              segments: [
                { start: 0, end: 6, kind: "shared" },
                { start: 6, end: 14, kind: "work" },
              ],
              result: "January 13",
              note: "6 days ahead",
            },
            {
              id: "b",
              label: "Silo Nine",
              detail: "Cologne",
              promised: [0, 15],
              segments: [
                { start: 0, end: 3, kind: "work" },
                { start: 3, end: 8, kind: "wait" },
                { start: 8, end: 13, kind: "shared" },
                { start: 13, end: 15, kind: "work" },
                { start: 15, end: 18, kind: "late" },
              ],
              result: "January 17",
              note: "3 days over",
              late: true,
            },
            {
              id: "c",
              label: "The Annex",
              detail: "Ghent",
              promised: [0, 28],
              segments: [
                { start: 0, end: 9, kind: "work" },
                { start: 9, end: 13, kind: "wait" },
                { start: 13, end: 19, kind: "shared" },
                { start: 19, end: 24, kind: "work" },
              ],
              result: "January 23",
              note: "4 days ahead",
            },
          ],
        },
      ]}
    />
  )
}
