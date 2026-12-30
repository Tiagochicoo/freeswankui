import { PhotoTrail } from "@/components/swank/photo-trail"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <PhotoTrail idle images={images} className="flex h-96 w-full items-end rounded-2xl bg-muted/40 p-4 ring-1 ring-border">
      <div className="max-w-72 rounded-xl bg-background/80 p-5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.25)] ring-1 ring-foreground/8 backdrop-blur-xl">
        <h2 className="text-2xl leading-[1.05] font-semibold tracking-[-0.04em]">Eight days outside</h2>
        <p className="mt-2 text-sm leading-relaxed text-balance text-muted-foreground">Photographs by Mina Okoye, from the first pass to the last field.</p>
        <button type="button" className="mt-4 h-10 rounded-full bg-foreground px-5 text-sm font-medium text-background transition active:scale-[0.97] hover:bg-foreground/85 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">Open the series</button>
      </div>
    </PhotoTrail>
  )
}
