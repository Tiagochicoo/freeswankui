import { ArrowDown } from "lucide-react"

import { ScrollWindow } from "@/components/swank/scroll-window"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <div tabIndex={0} role="region" aria-label="Scroll to open the picture" className="h-88 w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-sm ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ScrollWindow
        {...images[0]}
        className="h-[62rem]"
        intro={
          <div className="flex h-full flex-col items-center justify-between py-7 text-center">
            <div>
              <h2 className="text-3xl leading-none font-semibold tracking-tight">Nine days on foot</h2>
              <p className="mt-2 text-sm text-muted-foreground">212 km, one pair of shoes</p>
            </div>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">Scroll to arrive <ArrowDown aria-hidden className="size-4 motion-safe:animate-bounce" /></p>
          </div>
        }
      >
        <div className="[text-shadow:0_1px_3px_rgb(0_0_0/0.5),0_1px_28px_rgb(0_0_0/0.7)]">
          <h2 className="text-5xl font-semibold tracking-tight">We made it</h2>
          <p className="mt-3 text-base">The last dune, day nine, 7:10 in the evening</p>
        </div>
      </ScrollWindow>
    </div>
  )
}
