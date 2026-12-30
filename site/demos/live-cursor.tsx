import * as React from "react"

import { LiveCursor } from "@/components/swank/live-cursor"

import { HutPage, Scene, sheet } from "../canvas-art"

const leela = [
  { x: 128, y: 120 },
  { x: 232, y: 128, message: "Shorter headline?" },
  { x: 160, y: 164 },
  { x: 64, y: 76 },
]
const ryo = [
  { x: 300, y: 196 },
  { x: 258, y: 224 },
  { x: 330, y: 66, message: "I'll fix this one" },
  { x: 320, y: 130 },
]
export default function Demo() {
  const [at, setAt] = React.useState(1)
  React.useEffect(() => {
    const timer = setInterval(() => setAt((old) => old + 1), 2000)
    return () => clearInterval(timer)
  }, [])
  const [a, b] = [leela[at % 4], ryo[at % 4]]
  return (
    <Scene width={440} height={300}>
      <div className={`absolute top-6 left-6 h-[252px] w-[392px] overflow-hidden rounded-lg ${sheet}`}>
        <HutPage />
      </div>
      <LiveCursor name="Leela" color="#7c3aed" {...a} />
      <LiveCursor name="Ryo" color="#c2410c" {...b} />
    </Scene>
  )
}
