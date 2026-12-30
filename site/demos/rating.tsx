import * as React from "react"

import { Rating, ThumbRating } from "@/components/swank/rating"

const words = ["Tap a star", "Not good", "Could be better", "It was fine", "Really good", "Loved it"]
const spread = [142, 51, 16, 6, 3]

export default function Demo() {
  const [value, setValue] = React.useState(4)
  const [thumb, setThumb] = React.useState<"up" | "down">()
  return (
    <div className="w-full max-w-sm divide-y divide-border/70 rounded-2xl bg-card text-[13px] shadow-xs ring-1 ring-border/70">
      <div className="flex items-center gap-6 p-4">
        <div className="shrink-0">
          <p className="text-3xl leading-9 font-semibold tracking-tight tabular-nums">4.5</p>
          <Rating label="Average" value={4.5} />
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">218 reviews</p>
        </div>
        <ul className="flex-1 space-y-1">
          {spread.map((count, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
              {5 - i}
              <span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/8">
                <span className="block h-full rounded-full bg-amber-400" style={{ width: `${(count / 142) * 100}%` }} />
              </span>
              <span className="w-6 text-right">{count}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <span>
          <span className="block font-medium">How was your stay?</span>
          <span className="text-xs text-muted-foreground">{words[value]}</span>
        </span>
        <Rating label="Your rating" value={value} onValueChange={setValue} className="-mr-0.5" />
      </div>
      <div className="flex items-center justify-between gap-3 px-4 py-2 text-muted-foreground">
        Was this helpful?
        <ThumbRating value={thumb} onValueChange={setThumb} className="-mr-1.5" />
      </div>
    </div>
  )
}
