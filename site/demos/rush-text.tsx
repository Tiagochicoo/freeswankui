import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { RushText } from "@/components/swank/rush-text"

const values = ["1,204", "8,930", "12,500", "20,000"]

export default function Demo() {
  const [index, setIndex] = React.useState(0)
  useEvery(1800, true, () => setIndex((now) => (now + 1) % values.length))
  return <RushText value={values[index]} className="text-7xl font-semibold tracking-[-0.05em]" />
}
