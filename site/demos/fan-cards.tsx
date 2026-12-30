import { FanCards } from "@/components/swank/fan-cards"
import { images } from "../sample-images"

const days = [
  { day: "Mon", place: "Lake loop", far: "8 km", image: images[1] },
  { day: "Tue", place: "Pine valley", far: "14 km", image: images[2] },
  { day: "Wed", place: "Winter pass", far: "19 km", image: images[5] },
  { day: "Thu", place: "Red canyon", far: "11 km", image: images[4] },
  { day: "Fri", place: "Last dunes", far: "6 km", image: images[0] },
]

export default function Demo() {
  return (
    <FanCards open angle={10} className="px-20 pt-12 pb-10 max-sm:scale-80">
      {days.map(({ day, place, far, image }) => (
        <button key={day} type="button" className="block w-36 rounded-2xl bg-white p-1.5 text-left text-zinc-900 shadow-[0_1px_1px_rgb(0_0_0/0.12),0_12px_24px_-10px_rgb(0_0_0/0.4)] ring-1 ring-black/10 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:bg-[#f3f1ec]">
          <span className="relative block">
            <img src={image.src} alt={image.alt} className="h-38 w-full rounded-[10px] object-cover shadow-[inset_0_0_0_1px_rgb(0_0_0/0.1)]" />
            <span className="absolute top-1.5 left-1.5 rounded-md bg-white/90 px-1.5 py-0.5 text-[11px] font-semibold">{day}</span>
          </span>
          <span className="block px-1.5 pt-2 pb-1">
            <span className="block text-sm leading-tight font-semibold tracking-tight">{place}</span>
            <span className="mt-0.5 block text-xs text-zinc-600 tabular-nums">{far}</span>
          </span>
        </button>
      ))}
    </FanCards>
  )
}
