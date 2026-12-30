import * as React from "react"

import { ClashRadar } from "@/components/swank/clash-radar"

export default function Demo() {
  const [held, setHeld] = React.useState<string[]>([])
  return (
    <ClashRadar
      className="w-full max-w-xs"
      onHold={(id) => setHeld([...held, id])}
      clashes={[
        { id: "1", file: "map/route.ts", agents: ["Moss", "Wren"], near: 0.86, angle: 310 },
        { id: "2", file: "styles/theme.css", agents: ["Fern", "Echo"], near: 0.55, angle: 35 },
        { id: "3", file: "api/tides.ts", agents: ["Moss", "Cole"], near: 0.45, angle: 150 },
        { id: "4", file: "readme.md", agents: ["Sage", "Wren"], near: 0.15, angle: 230 },
        { id: "5", file: "config/lines.json", agents: ["Echo", "Cole"], near: 0.25, angle: 95 },
      ].map((item) => (held.includes(item.id) ? { ...item, near: 0.08 } : item))}
    />
  )
}
