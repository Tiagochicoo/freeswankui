import * as React from "react"

import { TimeLanes } from "@/components/swank/time-lanes"

export default function Demo() {
  const [selected, setSelected] = React.useState("b")
  return (
    <TimeLanes
      label="Launch plan"
      start={0}
      end={10}
      now={6.2}
      formatTick={(value) => `Day ${Math.floor(value + 1)}`}
      ticks={[0, 2, 4, 6, 8]}
      selected={selected}
      onSelect={setSelected}
      links={[
        ["a", "b"],
        ["b", "c"],
      ]}
      lanes={[
        { id: "1", label: "Design", detail: "Ana Beck", bars: [{ id: "a", start: 0, end: 3, label: "Mockups", tone: "violet" }] },
        { id: "2", label: "Build", detail: "Idris Kaplan", bars: [{ id: "b", start: 3.4, end: 7.5, label: "Pages and forms", progress: 0.65 }] },
        { id: "3", label: "Launch", detail: "Mina Okoye", bars: [{ id: "c", start: 8, end: 9.6, label: "Go live", ghost: true }] },
      ]}
    />
  )
}
