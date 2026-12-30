import { PhotoTrail } from "@/components/swank/photo-trail"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <PhotoTrail idle images={images} className="flex h-80 w-full max-w-3xl items-center justify-center rounded-2xl ring-1 ring-border">
      <p className="rounded-full bg-background/80 px-4 py-2 font-medium backdrop-blur">Move around in here</p>
    </PhotoTrail>
  )
}
