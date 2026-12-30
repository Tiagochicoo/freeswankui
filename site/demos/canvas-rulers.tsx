import * as React from "react"

import { CanvasRulers } from "@/components/swank/canvas-rulers"
import { InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"

export default function Demo() {
  const [view, setView] = React.useState({ x: 120, y: 70, zoom: 1 })
  const [items, setItems] = React.useState([{ id: "poster", label: "Poster", x: 60, y: 30, width: 240, height: 130 }])
  const [selected, setSelected] = React.useState<string | undefined>("poster")
  return (
    <div className="relative mx-auto h-80 w-full max-w-2xl overflow-hidden rounded-2xl ring-1 ring-border/70">
      <InfiniteCanvas
        label="Poster"
        className="h-full"
        items={items}
        selected={selected}
        onSelect={setSelected}
        onItemChange={(id, change) => setItems((old) => old.map((item) => (item.id === id ? { ...item, ...change } : item)))}
        renderItem={() => <div className="size-full bg-linear-to-br from-rose-400 to-orange-500" />}
        view={view}
        onViewChange={setView}
      />
      <CanvasRulers view={view} selection={items.find((item) => item.id === selected)} />
      <ZoomControls
        className="absolute right-3 bottom-3 z-20"
        zoom={view.zoom}
        onZoom={(zoom) => setView(zoomAt(view, zoom, 300, 160))}
        onReset={() => setView({ x: 120, y: 70, zoom: 1 })}
      />
    </div>
  )
}
