"use client"

import * as React from "react"
import { Armchair, RotateCw, Trash2, Undo2 } from "lucide-react"

import { tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { ShimmerText } from "@/components/swank/shimmer-text"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type PieceKind = "bed" | "desk" | "chair" | "sofa" | "shelf" | "plant" | "rug" | "table"
type Thing = { id: string; kind: PieceKind; x: number; y: number; turn: 0 | 90; fill: string }
type Line = { id: string; from: "you" | "it"; text: string }

// Everything is in centimeters.
const room = { width: 520, height: 400 }
const kinds: Record<PieceKind, { label: string; w: number; h: number; fill: string }> = {
  bed: { label: "Bed", w: 160, h: 205, fill: "#c7d2e8" },
  desk: { label: "Desk", w: 140, h: 65, fill: "#d9b48a" },
  chair: { label: "Chair", w: 50, h: 50, fill: "#e0a48c" },
  sofa: { label: "Sofa", w: 180, h: 85, fill: "#a9c3ae" },
  shelf: { label: "Bookshelf", w: 120, h: 32, fill: "#b98d63" },
  plant: { label: "Plant", w: 42, h: 42, fill: "#7fa66f" },
  rug: { label: "Rug", w: 200, h: 140, fill: "#ead9c0" },
  table: { label: "Round table", w: 95, h: 95, fill: "#cfa678" },
}
const thing = (id: string, kind: PieceKind, x: number, y: number, turn: 0 | 90 = 0): Thing => ({ id, kind, x, y, turn, fill: kinds[kind].fill })
const firstThings = [
  thing("rug", "rug", 205, 215),
  thing("bed", "bed", 20, 20),
  thing("desk", "desk", 350, 20),
  thing("chair", "chair", 395, 95),
  thing("shelf", "shelf", 480, 200, 90),
  thing("sofa", "sofa", 215, 305),
  thing("plant", "plant", 8, 350),
]
const fills = ["#c7d2e8", "#a9c3ae", "#e0a48c", "#d9b48a", "#ead9c0", "#b8a5cf", "#8a8f98"]
const door = { x: 60, y: 400, size: 85 }
const boxOf = ({ kind, x, y, turn }: Thing) => ({ x, y, w: turn ? kinds[kind].h : kinds[kind].w, h: turn ? kinds[kind].w : kinds[kind].h })
const hits = (a: Thing, b: Thing) => {
  if (a.kind === "rug" || b.kind === "rug") return false
  const [p, q] = [boxOf(a), boxOf(b)]
  return p.x < q.x + q.w - 1 && q.x < p.x + p.w - 1 && p.y < q.y + q.h - 1 && q.y < p.y + p.h - 1
}
const blocksDoor = (one: Thing) => {
  const box = boxOf(one)
  return one.kind !== "rug" && box.x < door.x + door.size && box.x + box.w > door.x && box.y + box.h > room.height - door.size
}
const inRoom = (one: Thing): Thing => {
  const box = boxOf(one)
  return { ...one, x: Math.round(Math.max(0, Math.min(room.width - box.w, one.x))), y: Math.round(Math.max(0, Math.min(room.height - box.h, one.y))) }
}
/** The first free spot, going along the walls before the middle. */
function freeSpot(kind: PieceKind, things: Thing[]): Thing | undefined {
  const spots: Thing[] = []
  for (const turn of [0, 90] as const)
    for (let y = 0; y <= room.height; y += 10)
      for (let x = 0; x <= room.width; x += 10) {
        const one = inRoom({ ...thing("new", kind, x, y, turn) })
        if (!things.some((other) => hits(one, other)) && !blocksDoor(one)) spots.push(one)
      }
  const wall = (one: Thing) => {
    const box = boxOf(one)
    return Math.min(box.x, box.y, room.width - box.x - box.w, room.height - box.y - box.h)
  }
  return spots.sort((a, b) => wall(a) - wall(b))[0]
}
const ideas = ["Find a place for a round table", "I need floor space for yoga", "Swap the bed for a sofa", "Is the door free?"]

function Drawing({ kind, w, h, fill }: { kind: PieceKind; w: number; h: number; fill: string }) {
  const line = { stroke: "#00000040", strokeWidth: 1.5, fill: "none" }
  if (kind === "plant")
    return (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx={w / 2}
            cy={h * 0.24}
            rx={w * 0.13}
            ry={h * 0.25}
            fill={fill}
            stroke="#00000025"
            transform={`rotate(${i * 45} ${w / 2} ${h / 2})`}
          />
        ))}
        <circle cx={w / 2} cy={h / 2} r={w * 0.14} fill="#5b4632" />
      </g>
    )
  if (kind === "table")
    return (
      <g>
        <circle cx={w / 2} cy={h / 2} r={w / 2} fill={fill} stroke="#00000040" strokeWidth="1.5" />
        <circle cx={w / 2} cy={h / 2} r={w * 0.32} {...line} opacity=".5" />
      </g>
    )
  return (
    <g>
      <rect width={w} height={h} rx={kind === "rug" ? 3 : 8} fill={fill} stroke="#00000040" strokeWidth="1.5" />
      {kind === "rug" && <rect x="9" y="9" width={w - 18} height={h - 18} {...line} strokeDasharray="4 4" />}
      {kind === "bed" && (
        <>
          <rect x="10" y="10" width={w / 2 - 15} height="42" rx="9" fill="#fff" fillOpacity=".8" />
          <rect x={w / 2 + 5} y="10" width={w / 2 - 15} height="42" rx="9" fill="#fff" fillOpacity=".8" />
          <path d={`M0 78H${w}`} {...line} />
        </>
      )}
      {kind === "sofa" && (
        <>
          <rect x="0" y="0" width={w} height="22" rx="8" fill="#00000018" />
          <rect x="0" width="18" height={h} rx="8" fill="#00000018" />
          <rect x={w - 18} width="18" height={h} rx="8" fill="#00000018" />
          <path d={`M${w / 2} 22V${h}`} {...line} />
        </>
      )}
      {kind === "chair" && <path d={`M6 ${h - 9}h${w - 12}`} stroke="#00000055" strokeWidth="6" strokeLinecap="round" />}
      {kind === "shelf" && [1, 2, 3].map((i) => <path key={i} d={`M${(w / 4) * i} 0V${h}`} {...line} />)}
      {kind === "desk" && <rect x={w / 2 - 22} y="9" width="44" height="28" rx="3" fill="#00000030" />}
    </g>
  )
}

export function RoomPlanner() {
  const [things, setThings] = React.useState(firstThings)
  const [past, setPast] = React.useState<Thing[][]>([])
  const [picked, setPicked] = React.useState<string | undefined>("desk")
  const [lines, setLines] = React.useState<Line[]>([
    { id: "a", from: "it", text: "This is your room, 5.2 by 4 meters. Tell me what you want to do in here, or move things yourself." },
  ])
  const [thinking, setThinking] = React.useState(false)
  const [showChat, setShowChat] = React.useState(false)
  const svg = React.useRef<SVGSVGElement>(null)
  const log = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ id: string; dx: number; dy: number; before: Thing[]; moved: boolean }>(undefined)

  const current = things.find((one) => one.id === picked)
  const crowded = things.filter((one) => things.some((other) => other.id !== one.id && hits(one, other)))
  const atDoor = things.filter(blocksDoor)
  const taken = things.filter((one) => one.kind !== "rug").reduce((sum, one) => sum + kinds[one.kind].w * kinds[one.kind].h, 0)
  const free = Math.round(100 - (taken / (room.width * room.height)) * 100)
  React.useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" })
  }, [lines, thinking])

  const commit = (next: Thing[]) => {
    setPast((old) => [...old.slice(-40), things])
    setThings(next)
  }
  const undo = () => {
    const last = past.at(-1)
    if (!last) return
    setPast(past.slice(0, -1))
    setThings(last)
  }
  const patch = (id: string, change: Partial<Thing>) => commit(things.map((one) => (one.id === id ? inRoom({ ...one, ...change }) : one)))
  const add = (kind: PieceKind) => {
    const spot = freeSpot(kind, things) ?? inRoom(thing("new", kind, 200, 150))
    const id = crypto.randomUUID()
    commit(kind === "rug" ? [{ ...spot, id }, ...things] : [...things, { ...spot, id }])
    setPicked(id)
  }
  const remove = (id: string) => {
    commit(things.filter((one) => one.id !== id))
    setPicked(undefined)
  }
  /** A small stand-in for a model. Send the text and `things` to yours, and get a new list back. */
  const answer = (text: string): { say: string; next?: Thing[]; pick?: string } => {
    const words = text.toLowerCase()
    const kind = (Object.keys(kinds) as PieceKind[]).find((name) => words.includes(name === "shelf" ? "shel" : name))
    if (words.includes("door"))
      return atDoor.length
        ? { say: `The ${kinds[atDoor[0].kind].label.toLowerCase()} is in the way of the door. It needs ${door.size} cm to open.`, pick: atDoor[0].id }
        : { say: `Yes. The door opens all the way, and there is ${door.size} cm free behind it.` }
    if (/yoga|space|dance|empty|floor/.test(words)) {
      const next = things.map((one): Thing => {
        if (one.kind === "sofa") return inRoom({ ...one, turn: 0, x: 330, y: 400 })
        if (one.kind === "rug") return inRoom({ ...one, x: 190, y: 140 })
        if (one.kind === "shelf") return inRoom({ ...one, turn: 90, x: 520, y: 120 })
        return one
      })
      return {
        say: "I pushed the sofa into the corner and the shelf up the wall. The rug is now clear, so you have 2 by 1.4 meters for a mat.",
        next,
      }
    }
    if (/swap|instead|replace/.test(words) && things.some((one) => one.kind === "bed")) {
      const rest = things.filter((one) => one.kind !== "bed")
      const spot = freeSpot("sofa", rest)
      return spot
        ? {
            say: "The bed is out and a second sofa stands by the wall. Undo brings the bed back.",
            next: [...rest, { ...spot, id: crypto.randomUUID() }],
          }
        : { say: "A second sofa does not fit, even without the bed." }
    }
    if (/remove|take out|get rid/.test(words) && kind)
      return things.some((one) => one.kind === kind)
        ? { say: `The ${kinds[kind].label.toLowerCase()} is gone.`, next: things.filter((one) => one.kind !== kind) }
        : { say: `There is no ${kinds[kind].label.toLowerCase()} in this room.` }
    if (/turn|rotate/.test(words) && (kind || current)) {
      const target = kind ? things.find((one) => one.kind === kind) : current
      return target
        ? {
            say: `I turned the ${kinds[target.kind].label.toLowerCase()}.`,
            next: things.map((one) => (one === target ? inRoom({ ...one, turn: one.turn ? 0 : 90 }) : one)),
            pick: target.id,
          }
        : { say: "I can’t find that one." }
    }
    if (kind) {
      const spot = freeSpot(kind, things)
      const id = crypto.randomUUID()
      return spot
        ? {
            say: `A ${kinds[kind].label.toLowerCase()} fits ${spot.turn ? "sideways " : ""}by the wall, and you can still walk past. I put it there.`,
            next: kind === "rug" ? [{ ...spot, id }, ...things] : [...things, { ...spot, id }],
            pick: id,
          }
        : { say: `There is no free spot for a ${kinds[kind].label.toLowerCase()}. Take something out first.` }
    }
    return { say: "I can add, remove or turn furniture, make floor space, and check the door. What would help?" }
  }
  const ask = (text: string) => {
    setLines((old) => [...old, { id: crypto.randomUUID(), from: "you", text }])
    setThinking(true)
    setTimeout(() => {
      const result = answer(text)
      setThinking(false)
      setLines((old) => [...old, { id: crypto.randomUUID(), from: "it", text: result.say }])
      if (result.next) commit(result.next)
      if (result.pick) setPicked(result.pick)
    }, 900)
  }
  const point = (event: React.PointerEvent) => {
    const spot = new DOMPoint(event.clientX, event.clientY).matrixTransform(svg.current!.getScreenCTM()!.inverse())
    return { x: spot.x, y: spot.y }
  }
  const guide = current && boxOf(current)
  return (
    <div className="flex h-dvh flex-col bg-background text-sm text-foreground">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/70 px-4">
        <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-amber-700 text-white">
          <Armchair className="size-4" />
        </span>
        <h1 className="font-medium">Attic room</h1>
        <span className="text-[13px] text-muted-foreground max-sm:hidden">5.2 × 4 m</span>
        <div className="ml-auto flex items-center gap-1.5">
          <IconButton small label="Undo" disabled={!past.length} onClick={undo}>
            <Undo2 />
          </IconButton>
          <SwankButton size="sm" className="lg:hidden" onClick={() => setShowChat(!showChat)}>
            {showChat ? "Room" : "Assistant"}
          </SwankButton>
          <SwankButton
            size="sm"
            variant="primary"
            onClick={() => toast("Shopping list copied", { description: `${things.length} pieces with their sizes.`, tone: "success" })}
          >
            Copy list
          </SwankButton>
          <ThemeToggle className="max-sm:hidden" />
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <section aria-label="Room" className={cn("flex min-w-0 flex-1 flex-col bg-muted/35", showChat && "max-lg:hidden")}>
          <div className="relative min-h-0 flex-1 p-4 pb-18 sm:px-8 sm:pt-6">
            <svg
              ref={svg}
              viewBox="-34 -34 588 480"
              className="size-full touch-none select-none"
              role="group"
              aria-label="Floor plan"
              onPointerDown={(event) => event.target === event.currentTarget && setPicked(undefined)}
            >
              <defs>
                <pattern id="planner-boards" width="60" height="26" patternUnits="userSpaceOnUse">
                  <rect width="60" height="26" fill="#efe3d1" />
                  <path d="M0 0H60M0 13H60M18 0V13M46 13V26" stroke="#d9c7ac" strokeWidth="1" />
                </pattern>
              </defs>
              <rect x="-10" y="-10" width={room.width + 20} height={room.height + 20} rx="3" className="fill-foreground/80" />
              <rect
                width={room.width}
                height={room.height}
                fill="url(#planner-boards)"
                className="dark:brightness-75"
                onPointerDown={() => setPicked(undefined)}
              />
              <rect x="190" y="-10" width="140" height="10" fill="#bfe0f2" />
              <path d="M190-5h140" stroke="#5c8ca8" strokeWidth="1.5" />
              <rect x={door.x} y={room.height} width={door.size} height="10" fill="#efe3d1" />
              <path
                d={`M${door.x} ${room.height}v-${door.size}a${door.size} ${door.size} 0 0 1 ${door.size} ${door.size}`}
                fill={atDoor.length ? "#ef444430" : "#00000010"}
                stroke={atDoor.length ? "#dc2626" : "#00000050"}
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {things.map((one) => {
                const box = boxOf(one)
                const { w, h, label } = kinds[one.kind]
                const active = one.id === picked
                return (
                  <g
                    key={one.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${label}, ${box.x} cm from the left, ${box.y} cm from the top`}
                    aria-pressed={active}
                    transform={`translate(${one.x} ${one.y})`}
                    className="cursor-grab outline-none active:cursor-grabbing"
                    onFocus={() => setPicked(one.id)}
                    onKeyDown={(event) => {
                      const move = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, -5], ArrowDown: [0, 5] }[event.key]
                      if (move) patch(one.id, { x: one.x + move[0], y: one.y + move[1] })
                      else if (event.key === "r") patch(one.id, { turn: one.turn ? 0 : 90 })
                      else if (event.key === "Delete" || event.key === "Backspace") remove(one.id)
                      else return
                      event.preventDefault()
                    }}
                    onPointerDown={(event) => {
                      event.currentTarget.setPointerCapture(event.pointerId)
                      const spot = point(event)
                      drag.current = { id: one.id, dx: spot.x - one.x, dy: spot.y - one.y, before: things, moved: false }
                      setPicked(one.id)
                    }}
                    onPointerMove={(event) => {
                      const hold = drag.current
                      if (hold?.id !== one.id) return
                      const spot = point(event)
                      const next = inRoom({ ...one, x: spot.x - hold.dx, y: spot.y - hold.dy })
                      // Pieces stick to a wall that is closer than 8 cm.
                      if (next.x < 8) next.x = 0
                      if (next.y < 8) next.y = 0
                      if (room.width - next.x - box.w < 8) next.x = room.width - box.w
                      if (room.height - next.y - box.h < 8) next.y = room.height - box.h
                      if (!hold.moved) setPast((old) => [...old.slice(-40), hold.before])
                      hold.moved = true
                      setThings((old) => old.map((entry) => (entry.id === one.id ? next : entry)))
                    }}
                    onPointerUp={() => {
                      drag.current = undefined
                    }}
                    onPointerCancel={() => {
                      drag.current = undefined
                    }}
                  >
                    <g transform={one.turn ? `translate(${h} 0) rotate(90)` : undefined}>
                      <Drawing kind={one.kind} w={w} h={h} fill={one.fill} />
                    </g>
                    {(active || crowded.includes(one)) && (
                      <rect
                        x="-3"
                        y="-3"
                        width={box.w + 6}
                        height={box.h + 6}
                        rx="9"
                        fill="none"
                        stroke={crowded.includes(one) ? "#dc2626" : "var(--brand-600)"}
                        strokeWidth="2.5"
                      />
                    )}
                  </g>
                )
              })}
              {guide && (
                <g pointerEvents="none" className="fill-brand-700 text-[11px] font-medium" stroke="var(--brand-600)" strokeWidth="1" strokeDasharray="3 3">
                  {guide.x > 14 && <path d={`M0 ${guide.y + guide.h / 2}H${guide.x}`} />}
                  {guide.y > 14 && <path d={`M${guide.x + guide.w / 2} 0V${guide.y}`} />}
                  {guide.x > 34 && (
                    <text x={guide.x - 7} y={guide.y + guide.h / 2 - 6} textAnchor="end" stroke="none">
                      {Math.round(guide.x)}
                    </text>
                  )}
                  {guide.y > 24 && (
                    <text x={guide.x + guide.w / 2 + 5} y={guide.y / 2 + 4} stroke="none">
                      {Math.round(guide.y)}
                    </text>
                  )}
                </g>
              )}
              <g className="fill-muted-foreground text-[12px]">
                <text x={room.width / 2} y={room.height + 32} textAnchor="middle">
                  5.2 m
                </text>
                <text transform={`translate(-18 ${room.height / 2}) rotate(-90)`} textAnchor="middle">
                  4 m
                </text>
              </g>
            </svg>
            {current && (
              <div
                role="toolbar"
                aria-label={kinds[current.kind].label}
                className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-2xl bg-popover p-1.5 whitespace-nowrap shadow-lg ring-1 ring-border"
              >
                <span className="pr-2 pl-2.5 text-[13px]">
                  <span className="font-medium">{kinds[current.kind].label}</span>
                  <span className="ml-2 text-muted-foreground tabular-nums max-sm:hidden">
                    {kinds[current.kind].w} × {kinds[current.kind].h} cm
                  </span>
                </span>
                <span className="flex gap-1 border-x border-border/70 px-2">
                  {fills.map((fill) => (
                    <button
                      key={fill}
                      type="button"
                      aria-label={`Color ${fill}`}
                      aria-pressed={current.fill === fill}
                      onClick={() => patch(current.id, { fill })}
                      className="size-5 rounded-full ring-1 ring-black/15 outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring aria-pressed:outline-2 aria-pressed:outline-offset-1 aria-pressed:outline-foreground"
                      style={{ background: fill }}
                    />
                  ))}
                </span>
                <IconButton small label="Turn" keys="r" onClick={() => patch(current.id, { turn: current.turn ? 0 : 90 })}>
                  <RotateCw />
                </IconButton>
                <IconButton small label="Take out" onClick={() => remove(current.id)}>
                  <Trash2 />
                </IconButton>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 overflow-x-auto border-t border-border/70 bg-background px-4 py-3">
            {(Object.keys(kinds) as PieceKind[]).map((kind) => (
              <button
                key={kind}
                type="button"
                onClick={() => add(kind)}
                className="flex shrink-0 flex-col items-center gap-1.5 rounded-xl px-2 py-1.5 text-xs text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                <svg aria-hidden viewBox={`-4 -4 ${kinds[kind].w + 8} ${kinds[kind].h + 8}`} className="h-9 w-14">
                  <Drawing kind={kind} w={kinds[kind].w} h={kinds[kind].h} fill={kinds[kind].fill} />
                </svg>
                {kinds[kind].label}
              </button>
            ))}
          </div>
        </section>
        <aside aria-label="Assistant" className={cn("flex w-full shrink-0 flex-col border-l border-border/70 lg:w-88", !showChat && "max-lg:hidden")}>
          <dl className="grid grid-cols-2 border-b border-border/70 text-[13px]">
            <div className="border-r border-border/70 px-4 py-3">
              <dt className="text-muted-foreground">Free floor</dt>
              <dd className="text-lg font-semibold tabular-nums">{free}%</dd>
            </div>
            <div className="px-4 py-3">
              <dt className="text-muted-foreground">Problems</dt>
              <dd className={cn("text-lg font-semibold tabular-nums", (crowded.length || atDoor.length) && tones.red.text)}>
                {(crowded.length ? 1 : 0) + atDoor.length || "None"}
              </dd>
            </div>
          </dl>
          <div ref={log} role="log" className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            {lines.map((line) =>
              line.from === "you" ? (
                <p key={line.id} className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-foreground px-3.5 py-2 leading-5 text-background">
                  {line.text}
                </p>
              ) : (
                <p key={line.id} className="max-w-[92%] leading-6">
                  {line.text}
                </p>
              )
            )}
            {thinking && (
              <p>
                <ShimmerText>Trying it out</ShimmerText>
              </p>
            )}
            {(crowded.length > 0 || atDoor.length > 0) && !thinking && (
              <p role="status" className={cn("rounded-xl px-3 py-2.5 text-[13px] leading-5", tones.red.soft)}>
                {crowded.length
                  ? `The ${kinds[crowded[0].kind].label.toLowerCase()} touches something else.`
                  : `The ${kinds[atDoor[0].kind].label.toLowerCase()} blocks the door.`}
              </p>
            )}
          </div>
          <div className="space-y-3 p-3">
            {lines.length < 3 && (
              <div className="flex flex-wrap gap-1.5">
                {ideas.map((text) => (
                  <SwankButton key={text} size="sm" onClick={() => ask(text)}>
                    {text}
                  </SwankButton>
                ))}
              </div>
            )}
            <PromptComposer placeholder="What should this room do?" onSend={ask} busy={thinking} />
          </div>
        </aside>
      </div>
      <Toaster />
    </div>
  )
}
