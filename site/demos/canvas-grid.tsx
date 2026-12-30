import * as React from "react"

import { CanvasGrid } from "@/components/swank/canvas-grid"
import { type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"
import { SegmentedControl } from "@/components/swank/segmented-control"

import { Furniture, Walls } from "../canvas-art"

const things = [
  { kind: "rug", x: 52, y: 92, width: 170, height: 110, color: "#c8d3cf" },
  { kind: "sofa", x: 62, y: 28, width: 150, height: 66, color: "#7d9a8c" },
  { kind: "table", x: 104, y: 126, width: 66, height: 44, color: "#c79f70" },
  { kind: "plant", x: 14, y: 14, width: 40, height: 40 },
  { kind: "bed", x: 336, y: 18, width: 112, height: 134, color: "#b9c4d6" },
  { kind: "desk", x: 374, y: 186, width: 76, height: 40, color: "#c79f70" },
] as const
export default function Demo() {
  const [variant, setVariant] = React.useState<"dots" | "lines" | "crosses">("lines")
  const [view, setView] = React.useState<CanvasView>({ x: 100, y: 44, zoom: 1 })
  const box = React.useRef<HTMLDivElement>(null)
  const fit = () => {
    const width = box.current!.offsetWidth
    const zoom = Math.min(1, (width - 40) / 480)
    // On a whole grid square, so the walls sit on the lines.
    setView({ zoom, x: Math.round((width - 460 * zoom) / 2 / 20) * 20, y: 40 })
  }
  React.useEffect(fit, [])
  return (
    <div ref={box} className="relative mx-auto h-90 w-full max-w-2xl overflow-hidden rounded-2xl ring-1 ring-border/70">
      <div className="absolute inset-0 bg-background" />
      <CanvasGrid variant={variant} view={view} />
      <InfiniteCanvas
        label="Floor plan"
        className="h-full bg-transparent bg-none"
        items={[]}
        renderItem={() => null}
        onItemChange={() => {}}
        onSelect={() => {}}
        mode="pan"
        view={view}
        onViewChange={setView}
      >
        <Walls width={460} height={240} split={260} />
        {things.map(({ x, y, width, height, ...thing }) => (
          <div key={thing.kind} className="absolute" style={{ left: x, top: y, width, height }}>
            <Furniture {...thing} />
          </div>
        ))}
      </InfiniteCanvas>
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl label="Grid" options={["dots", "lines", "crosses"]} value={variant} onValueChange={setVariant} />
        <ZoomControls
          zoom={view.zoom}
          onZoom={(zoom) => setView(zoomAt(view, zoom, box.current!.offsetWidth / 2, 180))}
          onReset={fit}
        />
      </div>
    </div>
  )
}
