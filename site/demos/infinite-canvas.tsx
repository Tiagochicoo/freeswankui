import * as React from "react"

import { type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"

const home = { x: 40, y: 30, zoom: 1 }
const first = [
  { id: "a", label: "Yellow card", x: 20, y: 30, width: 150, height: 100, tone: "bg-amber-200 text-amber-950" },
  { id: "b", label: "Blue card", x: 230, y: 90, width: 170, height: 120, tone: "bg-sky-200 text-sky-950" },
]
export default function Demo() {
  const [items, setItems] = React.useState(first)
  const [selected, setSelected] = React.useState<string | undefined>("a")
  const [view, setView] = React.useState<CanvasView>(home)
  return (
    <div className="relative w-full">
      <InfiniteCanvas
        className="rounded-xl ring-1 ring-border"
        label="Sketch board"
        items={items}
        selected={selected}
        onSelect={setSelected}
        onItemChange={(id, change) => setItems(items.map((item) => (item.id === id ? { ...item, ...change } : item)))}
        onRemove={(id) => setItems(items.filter((item) => item.id !== id))}
        renderItem={(item) => (
          <div className={`flex size-full items-center justify-center rounded-lg text-sm font-medium shadow-sm ${item.tone}`}>{item.label}</div>
        )}
        view={view}
        onViewChange={setView}
      />
      <ZoomControls
        className="absolute right-3 bottom-3"
        zoom={view.zoom}
        onZoom={(zoom) => setView(zoomAt(view, zoom, 240, 190))}
        onReset={() => setView(home)}
      />
    </div>
  )
}
