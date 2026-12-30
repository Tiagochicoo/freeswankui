import * as React from "react"

import { SummaryCard } from "@/components/swank/summary-card"

const versions = [
  "A gear in the large telescope broke. The new one takes nine days, so tours use the small telescope until then.",
  "Tours move to the small telescope for nine days while a new gear is on its way.",
]
export default function Demo() {
  const [at, setAt] = React.useState(0)
  return (
    <SummaryCard
      className="max-w-sm"
      from="4 messages"
      onRefresh={() =>
        new Promise((done) =>
          setTimeout(() => {
            setAt((old) => (old + 1) % 2)
            done()
          }, 1400)
        )
      }
    >
      {versions[at]}
    </SummaryCard>
  )
}
