import * as React from "react"

import { CanvasMinimap } from "@/components/swank/canvas-minimap"
import { InfiniteCanvas } from "@/components/swank/infinite-canvas"

import { Photo, type PhotoName, photos } from "../canvas-art"

const items: { id: PhotoName; x: number; y: number; width: number; height: number }[] = [
  { id: "canyon", x: 0, y: 0, width: 340, height: 220 },
  { id: "lake", x: 356, y: -60, width: 210, height: 280 },
  { id: "violet", x: 582, y: 0, width: 300, height: 180 },
  { id: "pines", x: 60, y: 236, width: 220, height: 260 },
  { id: "dunes", x: 296, y: 236, width: 360, height: 210 },
  { id: "winter", x: 672, y: 196, width: 210, height: 250 },
  { id: "bay", x: 898, y: 60, width: 240, height: 320 },
]
export default function Demo() {
  const [view, setView] = React.useState({ x: 26, y: 62, zoom: 0.8 })
  const box = React.useRef<HTMLDivElement>(null)
  const [screen, setScreen] = React.useState({ width: 440, height: 320 })
  React.useEffect(() => {
    const observer = new ResizeObserver(() => setScreen({ width: box.current!.offsetWidth, height: box.current!.offsetHeight }))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <InfiniteCanvas
        label="Mood board"
        className="h-80"
        items={[]}
        renderItem={() => null}
        onItemChange={() => {}}
        onSelect={() => {}}
        mode="pan"
        view={view}
        onViewChange={setView}
      >
        {items.map((item) => (
          <div key={item.id} className="absolute" style={{ left: item.x, top: item.y, width: item.width, height: item.height }}>
            <Photo name={item.id} className="rounded-lg shadow-md" />
          </div>
        ))}
      </InfiniteCanvas>
      <CanvasMinimap
        items={items.map((item) => ({ ...item, image: photos[item.id].src }))}
        view={view}
        screen={screen}
        onViewChange={setView}
        className="absolute right-3 bottom-3"
      />
    </div>
  )
}
