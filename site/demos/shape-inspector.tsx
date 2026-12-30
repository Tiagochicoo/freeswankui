import * as React from "react"
import { Square } from "lucide-react"

import { CanvasObject } from "@/components/swank/canvas-object"
import { SelectionBox } from "@/components/swank/selection-box"
import { alignRect, ShapeInspector } from "@/components/swank/shape-inspector"

import { Photo, sheet } from "../canvas-art"

const page = { x: 0, y: 0, width: 200, height: 336 }
export default function Demo() {
  const [shape, setShape] = React.useState({ x: 20, y: 206, width: 160, height: 96, angle: 0, radius: 16, opacity: 92, fill: "#d9532c" })
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div className={`relative h-[336px] w-[200px] rounded-lg ${sheet}`}>
        <div className="size-full overflow-hidden rounded-lg">
          <Photo name="dunes" />
        </div>
        <CanvasObject
          label="Title plate"
          x={shape.x}
          y={shape.y}
          width={shape.width}
          height={shape.height}
          tilt={shape.angle}
          onMove={(x, y) => setShape((old) => ({ ...old, x, y }))}
          className="@container overflow-hidden"
          style={{ background: shape.fill, opacity: shape.opacity / 100, borderRadius: shape.radius }}
        >
          <p className="p-[9cqw] text-[14cqw] leading-none font-semibold tracking-[-0.04em] text-white">
            Sand and
            <br />
            silence
          </p>
          <p className="px-[9cqw] text-[7cqw] font-medium text-white/90">Opens 3 October</p>
        </CanvasObject>
        <SelectionBox
          rect={shape}
          angle={shape.angle}
          minSize={40}
          hideLabel
          onResize={(rect) => setShape((old) => ({ ...old, ...rect }))}
        />
      </div>
      <ShapeInspector
        title={
          <>
            <Square aria-hidden /> Title plate
          </>
        }
        shape={shape}
        onShapeChange={(change) => setShape((old) => ({ ...old, ...change }))}
        onAlign={(to) => setShape((old) => ({ ...old, ...alignRect(old, page, to) }))}
      />
    </div>
  )
}
