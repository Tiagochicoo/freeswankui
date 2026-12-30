import * as React from "react"

import { CanvasRulers } from "@/components/swank/canvas-rulers"
import { InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"

import { Photo, sheet } from "../canvas-art"

const home = { x: 128, y: 66, zoom: 1 }
const start = [
  { id: "photo", label: "Cover photo", x: 210, y: 20, width: 190, height: 200 },
  { id: "title", label: "Title", x: 20, y: 20, width: 170, height: 100 },
]
export default function Demo() {
  const [view, setView] = React.useState(home)
  const [items, setItems] = React.useState(start)
  const [selected, setSelected] = React.useState<string | undefined>("photo")
  const box = React.useRef<HTMLDivElement>(null)
  const fit = () => {
    const width = box.current!.offsetWidth
    const zoom = Math.min(1, (width - 48) / 420)
    setView({ zoom, x: Math.round((width + 24 - 420 * zoom) / 2), y: 60 })
  }
  React.useEffect(fit, [])
  return (
    <div ref={box} className="relative mx-auto h-90 w-full max-w-2xl overflow-hidden rounded-2xl ring-1 ring-border/70">
      <div className="absolute inset-0 bg-muted/50" />
      <div
        aria-hidden
        className={`absolute top-0 left-0 h-60 w-105 origin-top-left ${sheet}`}
        style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.zoom})` }}
      >
        <p className="absolute bottom-5 left-5 text-[11px] leading-4 font-medium text-neutral-700">
          Marlow Fen
          <br />
          Side A, 33 rpm
        </p>
      </div>
      <InfiniteCanvas
        label="Record sleeve"
        className="h-full bg-transparent bg-none"
        items={items}
        selected={selected}
        onSelect={setSelected}
        onItemChange={(id, change) => setItems((old) => old.map((item) => (item.id === id ? { ...item, ...change } : item)))}
        renderItem={(item) =>
          item.id === "photo" ? (
            <Photo name="bay" />
          ) : (
            <p className="@container size-full overflow-hidden text-[#10243f]">
              <span className="block text-[33cqw] leading-[0.86] font-semibold tracking-[-0.065em]">
                Slow
                <br />
                Tide
              </span>
            </p>
          )
        }
        view={view}
        onViewChange={setView}
      />
      <CanvasRulers view={view} unit="mm" selection={items.find((item) => item.id === selected)} />
      <ZoomControls
        className="absolute right-3 bottom-3 z-20"
        zoom={view.zoom}
        onZoom={(zoom) => setView(zoomAt(view, zoom, box.current!.offsetWidth / 2, 180))}
        onReset={fit}
      />
    </div>
  )
}
