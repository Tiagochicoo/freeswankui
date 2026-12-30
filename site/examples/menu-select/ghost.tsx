import * as React from "react"

import { MenuSelect } from "@/components/swank/menu-select"

export default function Example() {
  const [tone, setTone] = React.useState("Friendly")
  return (
    <div className="pt-28">
      <MenuSelect label="Tone" variant="ghost" side="top" options={["Friendly", "Formal", "Short"]} value={tone} onValueChange={setTone} />
    </div>
  )
}
