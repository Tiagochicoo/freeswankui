import * as React from "react"

import { MeteringChart } from "@/components/swank/metering-chart"

const base = [32, 41, 38, 45, 52, 30, 28, 49, 58, 55, 61, 66, 40, 37, 63, 72, 70, 78, 81, 54, 49, 80, 88, 84]
export default function Demo() {
  const [today, setToday] = React.useState(3100)
  React.useEffect(() => {
    const timer = setInterval(() => setToday((value) => (value > 8800 ? 3100 : value + 37)), 1200)
    return () => clearInterval(timer)
  }, [])
  return (
    <MeteringChart
      live
      expected={8900}
      title="API calls, last 25 days"
      days={[...base.map((value, i) => ({ label: `Dec ${i + 6}`, value: value * 100 })), { label: "Today", value: today }]}
    />
  )
}
