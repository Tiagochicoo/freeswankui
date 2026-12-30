import * as React from "react"

import { RunWindow } from "@/components/swank/run-window"

export default function Demo() {
  const [value, setValue] = React.useState<[number, number]>([9, 15.5])
  return <RunWindow className="max-w-md" agent="Scout" value={value} onValueChange={setValue} now={14.25} />
}
