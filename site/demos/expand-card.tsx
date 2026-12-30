import { ArrowUpRight, MapPin } from "lucide-react"

import { ExpandCard } from "@/components/swank/expand-card"
import { images } from "../sample-images"

const places = [
  { name: "Cedar hill", area: "North shore", image: images[1], text: "The path is steep for ten minutes and flat for an hour. Bring water, and turn back at the second bridge if the fog comes in.", facts: [["Walk", "2 h 10"], ["Climb", "340 m"], ["Best at", "7 am"]] },
  { name: "Red steps", area: "Dry valley", image: images[4], text: "Go early, while the east wall is still in shade. The stone holds the heat, so an evening visit is warmer than it looks.", facts: [["Walk", "1 h 40"], ["Climb", "120 m"], ["Best at", "8 am"]] },
]

export default function Demo() {
  return (
    <div className="flex w-full max-w-md gap-4">
      {places.map((place) => (
        <ExpandCard
          key={place.name}
          title={place.name}
          className="min-w-0 flex-1"
          details={
            <>
              <img src={place.image.src} alt={place.image.alt} className="h-72 w-full object-cover" />
              <div className="p-6">
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground"><MapPin aria-hidden className="size-3.5" />{place.area}</p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">{place.name}</h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted-foreground">{place.text}</p>
                <dl className="mt-5 grid grid-cols-3 divide-x divide-border rounded-xl bg-muted/60 py-3">
                  {place.facts.map(([name, value]) => (
                    <div key={name} className="px-4"><dt className="text-xs text-muted-foreground">{name}</dt><dd className="mt-0.5 font-semibold tabular-nums">{value}</dd></div>
                  ))}
                </dl>
              </div>
            </>
          }
        >
          <span className="relative block h-72 overflow-hidden rounded-2xl text-white shadow-[0_1px_2px_rgb(0_0_0/0.2),0_16px_30px_-14px_rgb(0_0_0/0.5)]">
            <img src={place.image.src} alt="" className="size-full object-cover transition-transform duration-700 ease-out group-hover/expand:scale-105 motion-reduce:transition-none" />
            <span className="absolute inset-0 rounded-2xl bg-linear-to-t from-black/75 via-black/10 via-55% to-transparent ring-1 ring-white/15 ring-inset" />
            <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/35 backdrop-blur-md transition-colors group-hover/expand:bg-black/60"><ArrowUpRight aria-hidden className="size-4" /></span>
            <span className="absolute inset-x-4 bottom-4">
              <span className="block text-xs text-white/85">{place.area}</span>
              <span className="mt-0.5 block text-lg leading-tight font-semibold tracking-tight">{place.name}</span>
            </span>
          </span>
        </ExpandCard>
      ))}
    </div>
  )
}
