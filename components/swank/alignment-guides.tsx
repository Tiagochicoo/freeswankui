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
      const found = stops(moved).map((at) => others.filter((other) => stops(other).some((stop) => Math.abs(stop - at) < 0.5)))
      for (const [i, at] of stops(moved).entries()) {
        const matches = found[i]
        if (!matches.length) continue
        // When both edges line up the middle does too, and a third line would only add noise.
        if (i === 1 && found[0].length && found[2].length) continue
        const all = [...matches, moved]
        guides.push({ axis, at, from: Math.min(...all.map((box) => box[cross])), to: Math.max(...all.map((box) => box[cross] + box[crossSize])) })
      }
      continue
    }
    // Nothing lines up, so look for the same gap to both sides, or the gap that the two boxes on one side already have.
    const beside = others.filter((other) => other[cross] < rect[cross] + rect[crossSize] && other[cross] + other[crossSize] > rect[cross])
    const before = beside.filter((other) => other[axis] + other[size] <= rect[axis]).sort((a, b) => b[axis] + b[size] - a[axis] - a[size])[0]
    const after = beside.filter((other) => other[axis] >= rect[axis] + rect[size]).sort((a, b) => a[axis] - b[axis])[0]
    if (!before || !after) {
      const [near, way] = before ? [before, 1] : [after, -1]
      if (!near) continue
      const next = others
        .filter((other) => other[cross] < near[cross] + near[crossSize] && other[cross] + other[crossSize] > near[cross])
        .filter((other) => (way > 0 ? other[axis] + other[size] <= near[axis] : other[axis] >= near[axis] + near[size]))
        .sort((a, b) => way * (b[axis] - a[axis]))[0]
      if (!next) continue
      const gap = way > 0 ? near[axis] - next[axis] - next[size] : next[axis] - near[axis] - near[size]
      const target = way > 0 ? near[axis] + near[size] + gap : near[axis] - gap - rect[size]
      if (gap <= 0 || Math.abs(target - rect[axis]) > distance) continue
      place[axis] = target
      const at = rect[cross] + rect[crossSize] / 2
      const [a, b] = way > 0 ? [target - gap, near[axis] - gap] : [target + rect[size], near[axis] + near[size]]
      guides.push({ axis, at, from: a, to: a + gap, gap }, { axis, at, from: b, to: b + gap, gap })
      continue
    }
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

const ink = "stroke-rose-500 dark:stroke-rose-400"

export function AlignmentGuides({ guides, zoom = 1 }: AlignmentGuidesProps) {
  const px = 1 / zoom
  // Sizes go on top, so no line runs through a number.
  const ordered = [...guides].sort((a, b) => Number(a.gap !== undefined) - Number(b.gap !== undefined))
  return (
    <div aria-hidden className="pointer-events-none absolute top-0 left-0 z-20">
      <svg width="1" height="1" fill="none" strokeWidth={px} className="absolute overflow-visible">
        {ordered.map((guide) => {
          // An alignment line crosses its axis. A gap line runs along it, between two end caps.
          const upright = (guide.axis === "x") !== (guide.gap !== undefined)
          const { at, from, to } = guide
          const over = guide.gap === undefined ? 8 * px : 0
          const arm = (guide.gap === undefined ? 2.5 : 4) * px
          const end = (spot: number) =>
            guide.gap !== undefined
              ? upright
                ? `M${at - arm} ${spot}H${at + arm}`
                : `M${spot} ${at - arm}V${at + arm}`
              : upright
                ? `M${at - arm} ${spot - arm}L${at + arm} ${spot + arm}M${at + arm} ${spot - arm}L${at - arm} ${spot + arm}`
                : `M${spot - arm} ${at - arm}L${spot + arm} ${at + arm}M${spot - arm} ${at + arm}L${spot + arm} ${at - arm}`
          return (
            <path
              key={`${guide.axis}${guide.gap === undefined ? "" : "gap"}${Math.round(at)} ${guide.gap === undefined ? "" : Math.round(from)}`}
              d={`${upright ? `M${at} ${from - over}V${to + over}` : `M${from - over} ${at}H${to + over}`}${end(from)}${end(to)}`}
              className={`${ink} transition-opacity duration-150 motion-reduce:transition-none starting:opacity-0`}
            />
          )
        })}
      </svg>
      {ordered.map(
        (guide, i) =>
          guide.gap !== undefined && (
            <span
              key={i}
              className="absolute top-0 left-0 rounded-[min(5px,var(--radius,5px))] bg-rose-600 px-1 text-[10px] leading-4 font-medium text-white tabular-nums shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_2px_rgb(0_0_0/0.25)] transition-[scale] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] motion-reduce:transition-none starting:scale-60"
              style={{
                transform: `translate(${guide.axis === "x" ? (guide.from + guide.to) / 2 : guide.at}px, ${guide.axis === "x" ? guide.at : (guide.from + guide.to) / 2}px) scale(${px}) translate(-50%, -50%)`,
                transformOrigin: "0 0",
              }}
            >
              {Math.round(guide.gap)}
            </span>
          )
      )}
    </div>
  )
}
