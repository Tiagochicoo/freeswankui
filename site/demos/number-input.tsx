import * as React from "react"

import { NumberInput } from "@/components/swank/number-input"

export default function Demo() {
  const [tokens, setTokens] = React.useState(4000)
  const [heat, setHeat] = React.useState(0.7)
  return (
    <div className="w-full max-w-60 space-y-5">
      <NumberInput label="Output limit" unit="tokens" min={500} max={32000} step={500} value={tokens} onValueChange={setTokens} />
      <NumberInput label="Temperature" min={0} max={1} step={0.1} value={heat} onValueChange={setHeat} hint="Lower is steadier." />
    </div>
  )
}
