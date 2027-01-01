import * as React from "react"
import { BringToFront, Crop, Eraser, Lock, PaintBucket, Star } from "lucide-react"

import { type RadialItem, RadialMenu } from "@/components/swank/radial-menu"

export default function Demo() {
  const [last, setLast] = React.useState("")
  const item = (id: string, label: string, icon: React.ReactNode, more?: Partial<RadialItem>): RadialItem => ({
    id,
    label,
    icon,
    onSelect: () => setLast(label),
    ...more,
  })
  return (
    <RadialMenu
      label="Layer actions"
      className="w-full max-w-sm"
      items={[
        item("front", "Bring forward", <BringToFront />),
        item("crop", "Crop", <Crop />),
        item("paint", "Change color", <PaintBucket />),
        item("lock", "Lock", <Lock />),
        item("remove", "Remove", <Eraser />, { danger: true }),
        item("star", "Add to favorites", <Star />),
      ]}
    >
      <div
        tabIndex={0}
        className="flex h-80 w-full flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-border bg-muted/40 text-center text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <p className="font-medium">Right click or press and hold</p>
        <p role="status" className="h-5 text-muted-foreground">
          {last && `You picked: ${last}`}
        </p>
      </div>
    </RadialMenu>
  )
}
