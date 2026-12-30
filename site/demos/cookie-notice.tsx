import * as React from "react"

import { SwankButton } from "@/components/swank/button"
import { CookieNotice } from "@/components/swank/cookie-notice"

const kinds = [
  { value: "needed", label: "Needed", description: "Keep you signed in and remember your basket.", required: true },
  { value: "counts", label: "Visitor counts", description: "Tell us which pages people read. No names." },
  { value: "ads", label: "Ads", description: "Let other sites show you our bikes." },
]

export default function Demo() {
  const [chosen, setChosen] = React.useState<string[]>()
  if (chosen)
    return (
      <div className="space-y-3 text-center text-[13px]">
        <p className="text-muted-foreground">
          Allowed:{" "}
          {kinds
            .filter((kind) => chosen.includes(kind.value))
            .map((kind) => kind.label.toLowerCase())
            .join(", ")}
        </p>
        <SwankButton size="sm" onClick={() => setChosen(undefined)}>
          Change it
        </SwankButton>
      </div>
    )
  return (
    <CookieNotice kinds={kinds} onChoose={setChosen} policy={{ label: "Read the details", href: "#" }}>
      Some keep the shop working. The rest help us see what people like, and only run if you agree.
    </CookieNotice>
  )
}
