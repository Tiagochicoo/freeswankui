import * as React from "react"

import { Rating, ThumbRating } from "@/components/swank/rating"

export default function Demo() {
  const [value, setValue] = React.useState(4)
  const [thumb, setThumb] = React.useState<"up" | "down">()
  return (
    <div className="flex flex-col items-center gap-5 text-[13px]">
      <Rating label="Your rating" value={value} onValueChange={setValue} />
      <span className="flex items-center gap-2">
        <Rating label="Average" value={4.5} />
        4.5 from 218 reviews
      </span>
      <span className="flex items-center gap-1 text-muted-foreground">
        Was this helpful? <ThumbRating value={thumb} onValueChange={setThumb} />
      </span>
    </div>
  )
}
