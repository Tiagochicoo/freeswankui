import * as React from "react"

import { MachineShift, type MachineSpan, type MachineState, type ShiftMachine } from "@/components/swank/machine-shift"

/** Turns "setup 20, running 90" into spans that follow each other. */
const spans = (text: string): MachineSpan[] => {
  let from = 0
  return text.split(", ").map((part, i) => {
    const [state, minutes, ...reason] = part.split(" ")
    const span = { id: String(i), from, to: from + Number(minutes), state: state as MachineState, reason: reason.join(" ") || undefined }
    from = span.to
    return span
  })
}

export default function Demo() {
  const [machines, setMachines] = React.useState<ShiftMachine[]>([
    {
      id: "a",
      name: "Press 1",
      made: 1240,
      scrap: 18,
      speed: 270,
      spans: spans("setup 18, running 112, stopped 24 Tool change, running 96, slow 38, running 82"),
    },
    {
      id: "b",
      name: "Press 2",
      made: 890,
      scrap: 41,
      speed: 270,
      spans: spans("running 64, stopped 46, running 58, slow 52, stopped 31 No material, running 119"),
    },
    {
      id: "c",
      name: "Cutter",
      made: 2310,
      scrap: 9,
      speed: 480,
      spans: spans("setup 12, running 188, stopped 14 Cleaning, running 121, stopped 35"),
    },
  ])
  return (
    <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70 sm:p-5">
      <MachineShift
        machines={machines}
        start={360}
        reasons={["No material", "Tool change", "Cleaning", "Breakdown", "No operator"]}
        onReason={(machine, span, reason) =>
          setMachines(
            machines.map((one) =>
              one.id === machine ? { ...one, spans: one.spans.map((part) => (part.id === span ? { ...part, reason } : part)) } : one
            )
          )
        }
      />
    </div>
  )
}
