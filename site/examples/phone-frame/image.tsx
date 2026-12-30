import { PhoneFrame } from "@/components/swank/phone-frame"
import { images } from "../../sample-images"

export default function Example() {
  return (
    <div className="flex items-center justify-center gap-10">
      <PhoneFrame turn={24} tilt={6} finish="silver" className="w-40">
        <img src={images[2].src} alt={images[2].alt} />
      </PhoneFrame>
      <PhoneFrame turn={156} tilt={6} finish="burgundy" aria-label="Back of the phone" className="hidden w-40 sm:block" />
    </div>
  )
}
