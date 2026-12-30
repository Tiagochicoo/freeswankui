import * as React from "react"

import { TextArea } from "@/components/swank/text-area"

export default function Demo() {
  const [value, setValue] = React.useState("Keep replies short and friendly. Offer a refund when an order is more than a week late.")
  return (
    <TextArea
      label="Instructions"
      hint="Your agent reads this before every reply."
      value={value}
      onValueChange={setValue}
      maxLength={280}
      className="max-w-sm"
    />
  )
}
