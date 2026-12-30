import * as React from "react"

import { type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"

import { Photo, type PhotoName, sheet } from "../canvas-art"

type Piece = { id: string; label: string; x: number; y: number; width: number; height: number; photo?: PhotoName }
const first: Piece[] = [
  { id: "hero", label: "Main photo", x: 0, y: 0, width: 300, height: 196, photo: "canyon" },
  { id: "words", label: "Type sample", x: 316, y: 0, width: 168, height: 118 },
  { id: "dunes", label: "Texture photo", x: 316, y: 134, width: 168, height: 206, photo: "dunes" },
  { id: "palette", label: "Color palette", x: 0, y: 212, width: 144, height: 128 },
  { id: "bay", label: "Evening photo", x: 160, y: 212, width: 140, height: 128, photo: "violet" },
  { id: "brief", label: "The brief", x: 500, y: 0, width: 148, height: 152 },
  { id: "fields", label: "Daylight photo", x: 500, y: 168, width: 148, height: 172, photo: "fields" },
]
const colors = ["#7c2d1b", "#d9653b", "#f0b482", "#f6e7d3", "#3a4a5a"]

function Item({ item }: { item: Piece }) {
  if (item.photo) return <Photo name={item.photo} className="rounded-[6px] shadow-md" />
  return (
    <div className={`@container size-full overflow-hidden rounded-[6px] text-neutral-900 ${sheet}`}>
      {item.id === "palette" && (
        <div className="flex size-full flex-col">
          {colors.map((color) => (
            <span key={color} className="flex-1" style={{ background: color }} />
          ))}
        </div>
      )}
      {item.id === "words" && (
        <div className="flex size-full flex-col justify-between bg-[#f6e7d3] p-[8cqw] text-[#7c2d1b]">
          <span className="text-[38cqw] leading-[0.8] font-semibold tracking-[-0.07em]">Aa</span>
          <span className="text-[7cqw] font-medium">Warm, wide and a little dusty</span>
        </div>
      )}
      {item.id === "brief" && (
        <div className="p-[10cqw] text-[8.6cqw] leading-[1.45]">
          <p className="font-semibold">Red Mile, issue 4</p>
          <p className="mt-[4cqw] text-neutral-600">A travel zine about slow roads. No people in the photos, and no blue skies.</p>
        </div>
      )}
    </div>
  )
}

export default function Demo() {
  const [items, setItems] = React.useState(first)
  const [selected, setSelected] = React.useState<string | undefined>("dunes")
  const [view, setView] = React.useState<CanvasView>({ x: 24, y: 24, zoom: 0.9 })
  const box = React.useRef<HTMLDivElement>(null)
  const fit = () => {
    const { offsetWidth: width, offsetHeight: height } = box.current!
    const zoom = Math.min(1, (width - 48) / 648, (height - 96) / 340)
    setView({ zoom, x: (width - 648 * zoom) / 2, y: (height - 340 * zoom) / 2 - 8 })
  }
  React.useEffect(fit, [])
  return (
    <div ref={box} className="relative w-full">
      <InfiniteCanvas
        className="h-96 rounded-2xl ring-1 ring-border/70"
        label="Mood board"
        items={items}
        selected={selected}
        onSelect={setSelected}
        onItemChange={(id, change) => setItems((old) => old.map((item) => (item.id === id ? { ...item, ...change } : item)))}
        onRemove={(id) => setItems((old) => old.filter((item) => item.id !== id))}
        renderItem={(item) => <Item item={item} />}
        view={view}
        onViewChange={setView}
      />
      <ZoomControls
        className="absolute right-3 bottom-3"
        zoom={view.zoom}
        onZoom={(zoom) => setView(zoomAt(view, zoom, box.current!.offsetWidth / 2, box.current!.offsetHeight / 2))}
        onReset={fit}
      />
    </div>
  )
}
