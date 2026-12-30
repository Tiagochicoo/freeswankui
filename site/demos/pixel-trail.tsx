import { PixelTrail } from "@/components/swank/pixel-trail"

export default function Demo() {
  return (
    <div className="relative flex h-80 w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl ring-1 ring-border">
      <PixelTrail idle />
      <p className="relative text-lg text-muted-foreground">Move around in here</p>
    </div>
  )
}
