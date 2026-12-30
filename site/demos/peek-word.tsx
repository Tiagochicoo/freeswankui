import * as React from "react"

import { PeekWord } from "@/components/swank/peek-word"
import { images } from "../sample-images"

export default function Demo() {
  // The first photo shows what the words do, until someone points at one.
  const [first, setFirst] = React.useState(true)
  return (
    <p onPointerEnter={() => setFirst(false)} onFocus={() => setFirst(false)} className="max-w-md pt-44 text-2xl leading-relaxed font-medium tracking-[-0.02em] text-muted-foreground">
      First the <PeekWord {...images[0]} caption="Day 1, just after six">dunes</PeekWord>, then two nights by the <PeekWord {...images[1]} caption="Days 2 and 3, cold water">lake</PeekWord>, and home over the <PeekWord {...images[5]} open={first} caption="Day 4, chains needed">pass</PeekWord> before the snow.
    </p>
  )
}
