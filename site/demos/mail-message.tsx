import * as React from "react"

import { MailMessage } from "@/components/swank/mail-message"

export default function Demo() {
  const [star, setStar] = React.useState(true)
  return (
    <MailMessage
      className="rounded-2xl bg-card ring-1 ring-border"
      from="Greta Holm"
      address="greta@example.com"
      cc={["Emeka Obi", "Mateo Cruz"]}
      at="Monday, 23:40"
      starred={star}
      onStar={() => setStar(!star)}
      onReply={() => {}}
      files={[{ name: "gear-close-up.pdf", size: "840 KB" }]}
      body={
        "Rosa,\n\none gear in the base has lost two teeth. Where this leaves us:\n\n- The small telescope works\n- A new gear takes nine days\n- The dome motor sounds rough too\n\nGreta"
      }
    />
  )
}
