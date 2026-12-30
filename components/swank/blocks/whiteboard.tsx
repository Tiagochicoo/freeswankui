"use client"

import * as React from "react"
import {
  ArrowUp,
  Circle,
  Copy,
  Cylinder,
  Diamond,
  Eraser,
  Hand,
  Highlighter,
  MessageCircle,
  MousePointer2,
  MoveUpRight,
  NotebookPen,
  Pencil,
  Redo2,
  Square,
  Trash2,
  Undo2,
  X,
} from "lucide-react"

import { AlignmentGuides, type Guide, snapRect } from "@/components/swank/alignment-guides"
import { type Tone } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { CanvasArrow } from "@/components/swank/canvas-arrow"
import { CanvasMinimap } from "@/components/swank/canvas-minimap"
import { type CanvasRect } from "@/components/swank/canvas-object"
import { CanvasShape, type ShapeKind } from "@/components/swank/canvas-shape"
import { CanvasToolbar, type CanvasToolbarProps } from "@/components/swank/canvas-toolbar"
import { type Collaborator, CollaboratorBar } from "@/components/swank/collaborator-bar"
import { CommentPin } from "@/components/swank/comment-pin"
import { type ThreadComment } from "@/components/swank/comment-thread"
import { IconButton } from "@/components/swank/icon-button"
import { type CanvasView, InfiniteCanvas, zoomAt, ZoomControls } from "@/components/swank/infinite-canvas"
import { InkLayer, type InkStroke } from "@/components/swank/ink-layer"
import { LiveCursor } from "@/components/swank/live-cursor"
import { MarqueeSelect } from "@/components/swank/marquee-select"
import { boundsOf, SelectionBox } from "@/components/swank/selection-box"
import { SelectionToolbar } from "@/components/swank/selection-toolbar"
import { type NoteColor, StickyNote } from "@/components/swank/sticky-note"
import { cn } from "@/lib/utils"

export type BoardThing = CanvasRect & { id: string } & (
    { type: "note"; text: string; color: NoteColor; author?: string } | { type: "shape"; text: string; tone: Tone; kind: ShapeKind }
  )
export type BoardArrow = { id: string; from: string; to: string; label?: string; dashed?: boolean }
export type BoardPin = { id: string; x: number; y: number; comments: ThreadComment[]; resolved?: boolean }
export type Board = { things: BoardThing[]; arrows: BoardArrow[]; strokes: InkStroke[]; pins: BoardPin[] }

export type WhiteboardProps = {
  label?: string
  defaultBoard?: Board
  onBoardChange?: (board: Board) => void
  /** Other people on the board, with the spot their cursor is at. */
  people?: (Collaborator & { x?: number; y?: number; message?: string })[]
  /** The name on new notes and comments. */
  me?: string
  className?: string
}

const tools: CanvasToolbarProps["tools"] = [
  { id: "select", label: "Select", icon: <MousePointer2 />, keys: "v" },
  { id: "hand", label: "Move around", icon: <Hand />, keys: "h" },
  "line",
  { id: "note", label: "Sticky note", icon: <NotebookPen />, keys: "n" },
  {
    label: "Shapes",
    tools: [
      { id: "rectangle", label: "Rectangle", icon: <Square />, keys: "r" },
      { id: "ellipse", label: "Ellipse", icon: <Circle />, keys: "o" },
      { id: "diamond", label: "Diamond", icon: <Diamond />, keys: "d" },
      { id: "cylinder", label: "Cylinder", icon: <Cylinder /> },
    ],
  },
  {
    label: "Drawing tools",
    tools: [
      { id: "pen", label: "Pen", icon: <Pencil />, keys: "p" },
      { id: "highlighter", label: "Highlighter", icon: <Highlighter />, keys: "m" },
      { id: "eraser", label: "Eraser", icon: <Eraser />, keys: "e" },
    ],
  },
  { id: "comment", label: "Comment", icon: <MessageCircle />, keys: "c" },
]
const empty: Board = { things: [], arrows: [], strokes: [], pins: [] }
const swatches = [
  { name: "Yellow", value: "#fbbf24", note: "yellow", tone: "amber" },
  { name: "Pink", value: "#f472b6", note: "pink", tone: "red" },
  { name: "Blue", value: "#38bdf8", note: "blue", tone: "blue" },
  { name: "Green", value: "#34d399", note: "green", tone: "green" },
  { name: "Violet", value: "#a78bfa", note: "violet", tone: "violet" },
] as const
const reach = 6000

export function Whiteboard({ label = "Whiteboard", defaultBoard = empty, onBoardChange, people = [], me = "You", className }: WhiteboardProps) {
  const [board, setBoard] = React.useState(defaultBoard)
  const [past, setPast] = React.useState<Board[]>([])
  const [future, setFuture] = React.useState<Board[]>([])
  const [tool, setTool] = React.useState("select")
  const [selected, setSelected] = React.useState<string[]>([])
  const [openPin, setOpenPin] = React.useState("")
  const [guides, setGuides] = React.useState<Guide[]>([])
  const [following, setFollowing] = React.useState<string>()
  const [view, setView] = React.useState<CanvasView>({ x: 0, y: 0, zoom: 1 })
  const [screen, setScreen] = React.useState({ width: 0, height: 0 })
  const box = React.useRef<HTMLDivElement>(null)
  const gesture = React.useRef("")

  /** Shows the whole board in the middle. */
  const fit = React.useCallback((things: CanvasRect[], width: number, height: number) => {
    const bounds = boundsOf(things)
    if (!bounds || !width) return
    const zoom = Math.max(0.55, Math.min(1, (width - 48) / bounds.width, (height - 150) / bounds.height))
    // A board too large for the screen starts at its top left corner.
    setView({
      zoom,
      x: Math.max(16, (width - bounds.width * zoom) / 2) - bounds.x * zoom,
      y: Math.max(64, (height - bounds.height * zoom) / 2 - 6) - bounds.y * zoom,
    })
  }, [])
  const first = React.useRef(defaultBoard.things)
  React.useEffect(() => {
    let ready = false
    const observer = new ResizeObserver(() => {
      if (!box.current?.offsetWidth) return
      const size = { width: box.current.offsetWidth, height: box.current.offsetHeight }
      setScreen(size)
      if (!ready) fit(first.current, size.width, size.height)
      ready = true
    })
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [fit])

  /** Edits with the same name in a row undo as one step. */
  const change = (next: Partial<Board>, name = "") => {
    if (!name || gesture.current !== name) {
      setPast((old) => [...old.slice(-49), board])
      setFuture([])
    }
    gesture.current = name
    const full = { ...board, ...next }
    setBoard(full)
    onBoardChange?.(full)
  }
  const travel = (from: Board[], setFrom: typeof setPast, setTo: typeof setPast) => {
    const next = from.at(-1)
    if (!next) return
    gesture.current = ""
    setFrom(from.slice(0, -1))
    setTo((old) => [...old, board])
    setBoard(next)
    onBoardChange?.(next)
  }
  // Changing the tool can remove the element that had focus. The board takes it, so its keys keep working.
  const lastTool = React.useRef(tool)
  React.useEffect(() => {
    if (lastTool.current !== tool && (document.activeElement === document.body || !document.activeElement))
      box.current?.focus({ preventScroll: true })
    lastTool.current = tool
  }, [tool])
  const undo = () => travel(past, setPast, setFuture)
  const redo = () => travel(future, setFuture, setPast)
  const edit = (id: string, next: object, name: string) =>
    change({ things: board.things.map((thing) => (thing.id === id ? { ...thing, ...next } : thing)) }, `${name} ${id}`)

  const chosen = board.things.filter((thing) => selected.includes(thing.id))
  const bounds = boundsOf(chosen)
  const move = (id: string, x: number, y: number) => {
    const held = board.things.find((thing) => thing.id === id)!
    const group = selected.includes(id) ? chosen : [held]
    const area = boundsOf(group)!
    const wanted = { ...area, x: area.x + x - held.x, y: area.y + y - held.y }
    const snap = snapRect(
      wanted,
      board.things.filter((thing) => !group.includes(thing)),
      5 / view.zoom
    )
    setGuides(snap.guides)
    change(
      {
        things: board.things.map((thing) =>
          group.includes(thing) ? { ...thing, x: Math.round(thing.x + snap.x - area.x), y: Math.round(thing.y + snap.y - area.y) } : thing
        ),
      },
      "move"
    )
  }
  const moveEnd = () => {
    setGuides([])
    gesture.current = ""
  }
  const remove = () => {
    if (!selected.length) return
    const gone = new Set(selected)
    change({
      things: board.things.filter((thing) => !gone.has(thing.id)),
      arrows: board.arrows.filter((arrow) => !gone.has(arrow.from) && !gone.has(arrow.to)),
    })
    setSelected([])
  }
  const duplicate = () => {
    const copies = chosen.map((thing) => ({ ...thing, id: crypto.randomUUID(), x: thing.x + 24, y: thing.y + 24 }))
    change({ things: [...board.things, ...copies] })
    setSelected(copies.map((thing) => thing.id))
  }
  /** Joins the two selected things. */
  const join = () => change({ arrows: [...board.arrows, { id: crypto.randomUUID(), from: selected[0], to: selected[1] }] })
  const place = (x: number, y: number) => {
    const id = crypto.randomUUID()
    if (tool === "comment") {
      setOpenPin(id)
      change({ pins: [...board.pins, { id, x, y, comments: [] }] })
    } else {
      const thing: BoardThing =
        tool === "note"
          ? { id, type: "note", x: x - 84, y: y - 84, width: 168, height: 168, text: "", color: "yellow", author: me }
          : { id, type: "shape", kind: tool as ShapeKind, x: x - 70, y: y - 48, width: 140, height: 96, text: "", tone: "blue" }
      change({ things: [...board.things, thing] })
      setSelected([id])
    }
    setTool("select")
  }
  const zoomTo = (zoom: number) => setView((old) => zoomAt(old, zoom, screen.width / 2, screen.height / 2))
  const follow = (id: string | undefined) => {
    setFollowing(id)
    const person = people.find((one) => one.id === id)
    if (person?.x !== undefined && person.y !== undefined)
      setView((old) => ({ ...old, x: screen.width / 2 - person.x! * old.zoom, y: screen.height / 2 - person.y! * old.zoom }))
  }
  const drawing = tool === "pen" || tool === "highlighter" || tool === "eraser" ? tool : undefined
  const selecting = tool === "select"
  const colorOf = (thing: BoardThing) =>
    swatches.find((swatch) => (thing.type === "note" ? swatch.note === thing.color : swatch.tone === thing.tone))?.value

  return (
    <div
      ref={box}
      onKeyDown={(event) => {
        if ((event.target as Element).closest("input, textarea")) return
        const mod = event.metaKey || event.ctrlKey
        const key = event.key.toLowerCase()
        const byKey = tools.flatMap((one) => (one === "line" ? [] : "tools" in one ? one.tools : [one])).find((one) => one.keys === key)
        if (mod && key === "z") event.shiftKey ? redo() : undo()
        else if (mod && key === "d") duplicate()
        else if (key === "delete" || key === "backspace") remove()
        else if (!mod && !event.altKey && byKey) setTool(byKey.id)
        else return
        event.preventDefault()
      }}
      tabIndex={-1}
      className={cn("relative h-[600px] w-full outline-none overflow-hidden rounded-2xl bg-background text-[13px] ring-1 ring-border/70", className)}
    >
      <InfiniteCanvas
        label={label}
        className="h-full"
        items={[]}
        renderItem={() => null}
        onItemChange={() => {}}
        onSelect={() => setSelected([])}
        mode={selecting || drawing ? "select" : tool === "hand" ? "pan" : "place"}
        onPlace={place}
        view={view}
        onViewChange={(next) => {
          setFollowing(undefined)
          setView(next)
        }}
      >
        {selecting && (
          <MarqueeSelect
            label="Board"
            className="-inset-[6000px]"
            items={board.things}
            selected={selected}
            onSelectedChange={(ids) => {
              setSelected(ids)
              setOpenPin("")
            }}
            view={{ x: reach, y: reach, zoom: 1 }}
          />
        )}
        <div className={cn(!selecting && "pointer-events-none")}>
          {board.arrows.map((arrow) => {
            const [from, to] = [board.things.find((thing) => thing.id === arrow.from), board.things.find((thing) => thing.id === arrow.to)]
            return from && to && <CanvasArrow key={arrow.id} from={from} to={to} label={arrow.label} dashed={arrow.dashed} />
          })}
          {board.things.map((thing) => {
            const shared = {
              x: thing.x,
              y: thing.y,
              width: thing.width,
              height: thing.height,
              selected: chosen.length > 1 && selected.includes(thing.id),
              onSelect: (add: boolean) => {
                setOpenPin("")
                setSelected((old) => (add ? (old.includes(thing.id) ? old.filter((id) => id !== thing.id) : [...old, thing.id]) : [thing.id]))
              },
              onMove: (x: number, y: number) => move(thing.id, x, y),
              onMoveEnd: moveEnd,
              onTextChange: (text: string) => edit(thing.id, { text }, "text"),
            }
            return thing.type === "note" ? (
              <StickyNote key={thing.id} {...shared} text={thing.text} color={thing.color} author={thing.author} />
            ) : (
              <CanvasShape key={thing.id} {...shared} text={thing.text} kind={thing.kind} tone={thing.tone} />
            )
          })}
        </div>
        <InkLayer
          strokes={board.strokes}
          onStrokesChange={(strokes) => change({ strokes })}
          tool={drawing}
          color={tool === "highlighter" ? "#facc15" : "#3b82f6"}
          reach={drawing ? reach : 0}
        />
        {selecting && bounds && (
          <>
            <SelectionBox
              rect={bounds}
              zoom={view.zoom}
              minSize={48}
              onResize={chosen.length === 1 ? (rect) => edit(chosen[0].id, rect, "resize") : undefined}
              label={chosen.length > 1 ? `${chosen.length} selected` : undefined}
            />
            {!guides.length && (
              <SelectionToolbar
                rect={bounds}
                zoom={view.zoom}
                side={bounds.y * view.zoom + view.y < 60 ? "bottom" : "top"}
                className={bounds.y * view.zoom + view.y < 60 ? "top-9" : undefined}
                colors={swatches.map(({ name, value }) => ({ name, value }))}
                color={chosen.length === 1 ? colorOf(chosen[0]) : undefined}
                onColorChange={(value) => {
                  const swatch = swatches.find((one) => one.value === value)!
                  change({
                    things: board.things.map((thing) =>
                      !selected.includes(thing.id)
                        ? thing
                        : thing.type === "note"
                          ? { ...thing, color: swatch.note }
                          : { ...thing, tone: swatch.tone }
                    ),
                  })
                }}
                actions={[
                  [
                    ...(chosen.length === 2 ? [{ label: "Join with an arrow", icon: <MoveUpRight />, onSelect: join }] : []),
                    { label: "Duplicate", icon: <Copy />, keys: "mod+d", onSelect: duplicate },
                    { label: "Delete", icon: <Trash2 />, danger: true, onSelect: remove },
                  ],
                ]}
              />
            )}
          </>
        )}
        <AlignmentGuides guides={guides} zoom={view.zoom} />
        {board.pins.map((pin) => {
          const update = (next: Partial<BoardPin>, name?: string) =>
            change({ pins: board.pins.map((one) => (one.id === pin.id ? { ...one, ...next } : one)) }, name)
          const reply = (body: string) => update({ comments: [...pin.comments, { id: crypto.randomUUID(), author: me, time: "Now", body }] })
          return pin.comments.length ? (
            <CommentPin
              key={pin.id}
              {...pin}
              zoom={view.zoom}
              open={openPin === pin.id}
              onOpenChange={(open) => setOpenPin(open ? pin.id : "")}
              onMove={(x, y) => update({ x, y }, `pin ${pin.id}`)}
              onResolve={() => update({ resolved: !pin.resolved })}
              onReply={reply}
            />
          ) : (
            <NewPin
              key={pin.id}
              x={pin.x}
              y={pin.y}
              zoom={view.zoom}
              onSend={reply}
              onCancel={() => change({ pins: board.pins.filter((one) => one.id !== pin.id) })}
            />
          )
        })}
        {people.map(
          (person) =>
            person.x !== undefined &&
            person.y !== undefined &&
            !person.away && (
              <LiveCursor
                key={person.id}
                name={person.name.split(" ")[0]}
                color={person.color}
                x={person.x}
                y={person.y}
                message={person.message}
                scale={1 / view.zoom}
              />
            )
        )}
      </InfiniteCanvas>
      <div className="pointer-events-none absolute inset-x-3 top-3 flex justify-end *:pointer-events-auto">
        {people.length > 0 && <CollaboratorBar people={people} following={following} onFollow={follow} />}
      </div>
      <CanvasToolbar
        className="absolute bottom-3 left-1/2 max-w-[calc(100%-1rem)] -translate-x-1/2"
        tools={tools}
        value={tool}
        onValueChange={setTool}
      >
        <IconButton label="Undo" keys="mod+z" disabled={!past.length} onClick={undo}>
          <Undo2 />
        </IconButton>
        <IconButton label="Redo" keys="shift+mod+z" disabled={!future.length} onClick={redo} className="max-sm:hidden">
          <Redo2 />
        </IconButton>
      </CanvasToolbar>
      <ZoomControls
        className="absolute top-3 left-3"
        zoom={view.zoom}
        onZoom={zoomTo}
        onReset={() => fit(board.things, screen.width, screen.height)}
      />
      {screen.width > 0 && (
        <CanvasMinimap
          className="absolute right-3 bottom-3 max-lg:hidden"
          width={150}
          height={96}
          items={board.things.map((thing) => ({ ...thing, color: colorOf(thing) }))}
          view={view}
          screen={screen}
          onViewChange={setView}
        />
      )}
    </div>
  )
}

function NewPin({ x, y, zoom, onSend, onCancel }: { x: number; y: number; zoom: number; onSend: (text: string) => void; onCancel: () => void }) {
  const [text, setText] = React.useState("")
  return (
    <form
      className="absolute top-0 left-0 z-30 origin-top-left"
      style={{ transform: `translate(${x}px, ${y}px) scale(${1 / zoom})` }}
      onSubmit={(event) => {
        event.preventDefault()
        if (text.trim()) onSend(text.trim())
      }}
      onKeyDown={(event) => event.key === "Escape" && onCancel()}
    >
      <div className="absolute top-0 left-0 flex w-64 items-center gap-1 rounded-2xl rounded-tl-[min(3px,var(--radius,3px))] bg-popover p-1.5 pl-3 shadow-lg ring-2 ring-brand-500">
        <input
          autoFocus
          aria-label="New comment"
          placeholder="Add a comment"
          value={text}
          onChange={(event) => setText(event.target.value)}
          className="h-7 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
        />
        <SwankButton type="button" variant="ghost" size="icon-sm" aria-label="Cancel" onClick={onCancel}>
          <X />
        </SwankButton>
        <SwankButton type="submit" variant="primary" size="icon-sm" aria-label="Post" disabled={!text.trim()}>
          <ArrowUp />
        </SwankButton>
      </div>
    </form>
  )
}
