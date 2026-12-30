import * as React from "react"

import { type CardDetails, CardNumberField } from "@/components/swank/card-number-field"

export default function Demo() {
  const [card, setCard] = React.useState<CardDetails>({ number: "4242424242424242", expiry: "0831", code: "" })
  return (
    <div className="w-full max-w-80">
      <CardNumberField label="Card details" holder="Britt Nyholm" value={card} onValueChange={setCard} />
      <p className="mt-1 text-xs text-pretty text-muted-foreground">A demo with a test number. Real payments go through a payment provider.</p>
    </div>
  )
}
