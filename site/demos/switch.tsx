import * as React from "react"

import { Switch } from "@/components/swank/switch"

export default function Demo() {
  const [a, setA] = React.useState(true)
  const [b, setB] = React.useState(false)
  return (
    <div className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card px-4 shadow-xs ring-1 ring-border/70">
      <Switch row className="py-3.5" label="Automatic replies" description="Answer common questions right away." checked={a} onCheckedChange={setA} />
      <Switch row className="py-3.5" label="Weekend mode" description="Hold non-urgent mail until Monday." checked={b} onCheckedChange={setB} />
    </div>
  )
}
