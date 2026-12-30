import { ScrollWindow } from "@/components/swank/scroll-window"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <div tabIndex={0} role="region" aria-label="Scroll to open the picture" className="h-80 w-full max-w-2xl overflow-y-auto rounded-2xl ring-1 ring-border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <ScrollWindow {...images[1]} className="h-[56rem]">
        <h2 className="text-4xl font-semibold tracking-tight">We made it</h2>
      </ScrollWindow>
    </div>
  )
}
