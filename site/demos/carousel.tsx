import { Carousel } from "@/components/swank/carousel"
import { images } from "../sample-images"

export default function Demo() {
  return (
    <Carousel label="Places" slideClassName="basis-2/3 sm:basis-2/5" className="max-w-2xl">
      {images.map((image) => (
        <figure key={image.alt}>
          <img {...image} className="h-60 w-full rounded-2xl object-cover shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]" />
          <figcaption className="mt-2 text-sm font-medium">{image.alt}</figcaption>
        </figure>
      ))}
    </Carousel>
  )
}
