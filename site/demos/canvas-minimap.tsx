import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { CanvasMinimap } from "@/components/swank/canvas-minimap"

const items = [
  { id: "a", x: 0, y: 0, width: 260, height: 160, color: "#38bdf8" },
  { id: "b", x: 320, y: -40, width: 180, height: 180, color: "#fbbf24" },
  { id: "c", x: 560, y: 80, width: 280, height: 150, color: "#a78bfa" },
  { id: "d", x: 80, y: 240, width: 200, height: 200, color: "#34d399" },
  { id: "e", x: 360, y: 300, width: 320, height: 120, color: "#fb7185" },
  { id: "f", x: 900, y: 260, width: 180, height: 180, color: "#38bdf8" },
]
export default function Demo() {
  const [view, setView] = React.useState({ x: 40, y: 70, zoom: 0.8 })
  const box = React.useRef<HTMLDivElement>(null)
  const [screen, setScreen] = React.useState({ width: 440, height: 288 })
  React.useEffect(() => {
    const observer = new ResizeObserver(() => setScreen({ width: box.current!.offsetWidth, height: box.current!.offsetHeight }))
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} className="relative mx-auto h-72 w-full max-w-2xl overflow-hidden rounded-2xl bg-background ring-1 ring-border/70">
      <CanvasGrid view={view} />
      <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}>
        {items.map((item) => (
          <span
            key={item.id}
            className="absolute rounded-xl"
            style={{ left: item.x, top: item.y, width: item.width, height: item.height, background: item.color }}
          />
        ))}
      </div>
      <CanvasMinimap items={items} view={view} screen={screen} onViewChange={setView} className="absolute right-3 bottom-3" />
    </div>
  )
}
