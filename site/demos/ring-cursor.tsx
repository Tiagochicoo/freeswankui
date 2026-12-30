import { RingCursor } from "@/components/swank/ring-cursor"
import { images } from "../sample-images"

const work = [
  { image: images[0], name: "Dune hotel", kind: "Identity", label: "View" },
  { image: images[1], name: "Lake house", kind: "Website", label: "View" },
  { image: images[3], name: "Ridge radio", kind: "Film", label: "Play" },
]

export default function Demo() {
  return (
    <RingCursor idle className="w-full rounded-2xl bg-card p-6 ring-1 ring-border sm:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-3xl font-semibold tracking-[-0.04em]">Recent work</h2>
        <a href="#/components" className="rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring">All projects</a>
      </div>
      <ul className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
        {work.map(({ image, name, kind, label }) => (
          <li key={name}>
            <div data-cursor={label} className="overflow-hidden rounded-xl ring-1 ring-foreground/10">
              <img src={image.src} alt={image.alt} className="aspect-4/5 w-full object-cover transition-transform duration-700 ease-out hover:scale-105 sm:aspect-square" />
            </div>
            <p className="mt-3 text-sm font-medium">{name}</p>
            <p className="text-[13px] text-muted-foreground">{kind}</p>
          </li>
        ))}
      </ul>
    </RingCursor>
  )
}
