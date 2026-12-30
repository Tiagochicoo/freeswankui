import { PeekWord } from "@/components/swank/peek-word"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <p className="max-w-md pt-24 text-2xl leading-relaxed font-medium tracking-[-0.02em] text-muted-foreground">
      First the <PeekWord {...images[0]}>dunes</PeekWord>, then two nights by the <PeekWord {...images[1]}>lake</PeekWord>, and home over the <PeekWord {...images[5]}>pass</PeekWord> before the snow.
    </p>
  )
}
