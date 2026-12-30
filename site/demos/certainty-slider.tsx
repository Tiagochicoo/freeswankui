import * as React from "react"

import { CertaintySlider } from "@/components/swank/certainty-slider"

const samples = Array.from({ length: 260 }, (_, i) => {
  const sure = Math.min(0.99, Math.max(0.05, 0.72 + 0.32 * Math.sin(i * 12.9) * Math.abs(Math.cos(i * 4.7))))
  return { sure, right: (i * 0.618034) % 1 < 0.3 + 0.7 * Math.sqrt(sure) }
})
export default function Demo() {
  const [value, setValue] = React.useState(0.7)
  return <CertaintySlider className="w-full max-w-sm" samples={samples} value={value} onValueChange={setValue} />
}
