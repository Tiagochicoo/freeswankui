import { type CanvasRect } from "@/components/swank/canvas-object"

export type Guide = {
  /** "x" is a vertical line, "y" a horizontal one. */ axis: "x" | "y"
  at: number
  from: number
  to: number
  /** Set for an equal gap. The line then runs along the axis and shows this size. */ gap?: number
}

/** Finds the nearest place where `rect` lines up with the others, and the lines to draw for it. */
export function snapRect(rect: CanvasRect, others: CanvasRect[], distance = 6): { x: number; y: number; guides: Guide[] } {
  const place = { x: rect.x, y: rect.y }
  const guides: Guide[] = []
  for (const axis of ["x", "y"] as const) {
    const [size, cross, crossSize] = axis === "x" ? (["width", "y", "height"] as const) : (["height", "x", "width"] as const)
    const stops = (box: CanvasRect) => [box[axis], box[axis] + box[size] / 2, box[axis] + box[size]]
    let best = distance + 0.01
    let shift = 0
    for (const other of others)
      for (const mine of stops(rect))
        for (const theirs of stops(other))
          if (Math.abs(theirs - mine) < Math.abs(best)) {
            best = Math.abs(theirs - mine)
            shift = theirs - mine
          }
    if (best <= distance) {
      place[axis] = rect[axis] + shift
      const moved = { ...rect, [axis]: place[axis] }
      for (const at of stops(moved)) {
        const matches = others.filter((other) => stops(other).some((stop) => Math.abs(stop - at) < 0.5))
        if (!matches.length) continue
        const all = [...matches, moved]
        guides.push({ axis, at, from: Math.min(...all.map((box) => box[cross])), to: Math.max(...all.map((box) => box[cross] + box[crossSize])) })
      }
      continue
    }
    // Nothing lines up, so look for a neighbor on each side with the same gap to both.
    const beside = others.filter((other) => other[cross] < rect[cross] + rect[crossSize] && other[cross] + other[crossSize] > rect[cross])
    const before = beside.filter((other) => other[axis] + other[size] <= rect[axis]).sort((a, b) => b[axis] + b[size] - a[axis] - a[size])[0]
    const after = beside.filter((other) => other[axis] >= rect[axis] + rect[size]).sort((a, b) => a[axis] - b[axis])[0]
    if (!before || !after) continue
    const gap = (after[axis] - before[axis] - before[size] - rect[size]) / 2
    const target = before[axis] + before[size] + gap
    if (Math.abs(target - rect[axis]) > distance) continue
    place[axis] = target
    const at = rect[cross] + rect[crossSize] / 2
    guides.push({ axis, at, from: target - gap, to: target, gap }, { axis, at, from: target + rect[size], to: after[axis], gap })
  }
  return { ...place, guides }
}

export type AlignmentGuidesProps = {
  guides: Guide[]
  /** The zoom of the canvas around it. Keeps the lines thin. */
  zoom?: number
}

export function AlignmentGuides({ guides, zoom = 1 }: AlignmentGuidesProps) {
  const thin = 1 / zoom
  return (
    <div aria-hidden className="pointer-events-none absolute top-0 left-0 z-20">
      {guides.map((guide, i) => {
        // An alignment line crosses its axis. A gap line runs along it.
        const upright = (guide.axis === "x") !== (guide.gap !== undefined)
        const long = guide.to - guide.from
        return (
          <span
            key={i}
            className="absolute flex items-center justify-center bg-rose-500"
            style={
              upright
                ? { left: guide.at - thin / 2, top: guide.from, width: thin, height: long }
                : { left: guide.from, top: guide.at - thin / 2, width: long, height: thin }
            }
          >
            {guide.gap !== undefined && (
              <span
                className="shrink-0 rounded bg-rose-600 px-1 text-[10px] leading-4 font-medium text-white tabular-nums"
                style={{ transform: `scale(${thin})` }}
              >
                {Math.round(guide.gap)}
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}
