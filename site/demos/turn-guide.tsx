import * as React from "react"
import { Pause, Play } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { type GuideArea, type GuideLeg, type GuidePoint, TurnGuide, type TurnGuideProps } from "@/components/swank/turn-guide"

const legs: GuideLeg[] = [
  { street: "Cooper Street", to: [100, 140] },
  { street: "Hazel Row", to: [200, 140] },
  { street: "Weaver Lane", to: [200, 20] },
  { street: "Market Square", to: [120, 20] },
]
const streets: TurnGuideProps["streets"] = [
  ...[-40, 20, 80, 140, 200, 260, 320].map((y): [GuidePoint, GuidePoint] => [
    [-160, y],
    [440, y],
  ]),
  ...[-60, 0, 50, 100, 150, 200, 270].map((x): [GuidePoint, GuidePoint] => [
    [x, -260],
    [x, 420],
  ]),
]
const areas: GuideArea[] = [
  { kind: "park", x: 110, y: 90, width: 30, height: 40 },
  { kind: "park", x: 9, y: 28, width: 32, height: 43 },
  { kind: "building", x: 60, y: 150, width: 30, height: 38 },
  { kind: "building", x: 110, y: 152, width: 28, height: 34 },
  { kind: "building", x: 160, y: 88, width: 28, height: 42 },
  { kind: "building", x: 60, y: 30, width: 28, height: 40 },
  { kind: "building", x: 212, y: 30, width: 44, height: 40 },
  { kind: "water", x: 212, y: 88, width: 46, height: 44 },
]

export default function Demo() {
  const [meters, setMeters] = React.useState(45)
  const [moving, setMoving] = React.useState(false)
  React.useEffect(() => {
    if (!moving) return
    const timer = setInterval(() => setMeters((now) => Math.min(430, now + 0.9)), 33)
    return () => clearInterval(timer)
  }, [moving])
  return (
    <div className="w-full max-w-sm space-y-3">
      <TurnGuide
        start={[100, 250]}
        legs={legs}
        progress={meters}
        streets={streets}
        areas={areas}
        now={new Date(2027, 5, 9, 9, 24)}
        onEnd={() => {
          setMoving(false)
          setMeters(0)
        }}
      />
      <SwankButton className="w-full" onClick={() => setMoving(!moving)}>
        {moving ? <Pause /> : <Play />} {moving ? "Stop" : "Start walking"}
      </SwankButton>
    </div>
  )
}
