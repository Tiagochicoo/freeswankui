"use client"

import * as React from "react"
import { Plus } from "lucide-react"

import { type Tone, tones } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type KanbanColumn = { id: string; title: string; tone?: Tone }
export type KanbanCard = { id: string; column: string }

export type KanbanBoardProps<Item extends KanbanCard> = {
  label: string
  columns: KanbanColumn[]
  cards: Item[]
  /** Called with the full list in its new order. */
  onCardsChange: (cards: Item[]) => void
  renderCard: (card: Item) => React.ReactNode
  cardLabel: (card: Item) => string
  onAdd?: (column: string) => void
  className?: string
}

type Place = { column: string; before?: string }
type Drag = { id: string; x: number; y: number; width: number; height: number; to: Place }

function put<Item extends KanbanCard>(cards: Item[], id: string, { column, before }: Place) {
  const card = cards.find((item) => item.id === id)
  if (!card || before === id) return cards
  const rest = cards.filter((item) => item.id !== id)
  const at = before ? rest.findIndex((item) => item.id === before) : rest.length
  return [...rest.slice(0, at), { ...card, column }, ...rest.slice(at)]
}

/** Drag a card with a mouse, or hold it for a moment on a touch screen. From the keyboard, press Alt with an arrow key. */
export function KanbanBoard<Item extends KanbanCard>({
  label,
  columns,
  cards,
  onCardsChange,
  renderCard,
  cardLabel,
  onAdd,
  className,
}: KanbanBoardProps<Item>) {
  const root = React.useRef<HTMLDivElement>(null)
  const spots = React.useRef(new Map<string, { x: number; y: number }>())
  const refocus = React.useRef<string>(undefined)
  const stop = React.useRef<() => void>(undefined)
  const [drag, setDrag] = React.useState<Drag>()
  const [said, setSaid] = React.useState("")
  const lifting = React.useRef(false)
  React.useEffect(() => {
    // Has to be there before the touch starts, or the browser scrolls instead.
    const node = root.current!
    const block = (event: TouchEvent) => lifting.current && event.cancelable && event.preventDefault()
    node.addEventListener("touchmove", block, { passive: false })
    return () => {
      node.removeEventListener("touchmove", block)
      stop.current?.()
    }
  }, [])

  const shown = drag ? put(cards, drag.id, drag.to) : cards
  const order = shown.map((card) => `${card.column}/${card.id}`).join()
  const cardNodes = () => [...root.current!.querySelectorAll<HTMLElement>("[data-card]")]

  // Cards slide to their new spot instead of jumping.
  React.useLayoutEffect(() => {
    const board = root.current!.getBoundingClientRect()
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const next = new Map<string, { x: number; y: number }>()
    for (const node of cardNodes()) {
      const id = node.dataset.card!
      node.getAnimations().forEach((animation) => animation.id === "slide" && animation.cancel())
      const box = node.getBoundingClientRect()
      const spot = { x: box.left - board.left + root.current!.scrollLeft, y: box.top - board.top }
      const old = spots.current.get(id)
      next.set(id, spot)
      if (!old || still || (Math.abs(old.x - spot.x) < 1 && Math.abs(old.y - spot.y) < 1)) continue
      node.animate([{ translate: `${old.x - spot.x}px ${old.y - spot.y}px` }, { translate: "0 0" }], {
        id: "slide",
        duration: 260,
        easing: "cubic-bezier(0.2, 1.1, 0.4, 1)",
      })
    }
    spots.current = next
    if (refocus.current) root.current!.querySelector<HTMLElement>(`[data-card="${CSS.escape(refocus.current)}"]`)?.focus()
    refocus.current = undefined
  }, [order])

  const move = (id: string, to: Place) => {
    const card = cards.find((item) => item.id === id)
    const next = put(cards, id, to)
    if (!card || next.every((item, i) => item.id === cards[i].id && item.column === cards[i].column)) return
    onCardsChange(next)
    const mates = next.filter((item) => item.column === to.column)
    setSaid(
      `${cardLabel(card)}, ${columns.find((item) => item.id === to.column)?.title}, ${mates.findIndex((item) => item.id === id) + 1} of ${mates.length}`
    )
  }
  const onKeyDown = (event: React.KeyboardEvent, card: Item) => {
    if (!event.altKey) return
    const c = columns.findIndex((column) => column.id === card.column)
    const mates = cards.filter((item) => item.column === card.column)
    const at = mates.indexOf(card)
    let to: Place | undefined
    if (event.key === "ArrowRight" && columns[c + 1]) to = { column: columns[c + 1].id }
    else if (event.key === "ArrowLeft" && columns[c - 1]) to = { column: columns[c - 1].id }
    else if (event.key === "ArrowUp" && at > 0) to = { column: card.column, before: mates[at - 1].id }
    else if (event.key === "ArrowDown" && at < mates.length - 1) to = { column: card.column, before: mates[at + 2]?.id }
    if (!to) return
    event.preventDefault()
    refocus.current = card.id
    move(card.id, to)
  }

  const onPointerDown = (event: React.PointerEvent<HTMLElement>, card: Item) => {
    if (event.button !== 0 || (event.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return
    const node = event.currentTarget
    const box = node.getBoundingClientRect()
    const from = { x: event.clientX, y: event.clientY }
    const grip = { x: from.x - box.left, y: from.y - box.top }
    const touch = event.pointerType !== "mouse"
    let last: Drag | undefined
    let point = from
    let frame = 0

    /** The column under the pointer and the card it would sit above. */
    const find = (): Place => {
      const lists = [...root.current!.querySelectorAll<HTMLElement>("[data-column]")]
      const far = (list: HTMLElement) => {
        const { left, right } = list.getBoundingClientRect()
        return Math.max(left - point.x, point.x - right, 0)
      }
      const list = lists.reduce((best, item) => (far(item) < far(best) ? item : best))
      const middle = point.y - grip.y + box.height / 2 - list.getBoundingClientRect().top
      const next = [...list.querySelectorAll<HTMLElement>("[data-card]")].find(
        (item) => item.dataset.card !== card.id && middle < item.offsetTop + item.offsetHeight / 2
      )
      return { column: list.dataset.column!, before: next?.dataset.card }
    }
    const update = () => {
      last = { id: card.id, x: point.x - grip.x, y: point.y - grip.y, width: box.width, height: box.height, to: find() }
      setDrag(last)
    }
    // Near the left or right edge the board scrolls along.
    const scroll = () => {
      const edge = root.current!.getBoundingClientRect()
      const push = point.x > edge.right - 40 ? 8 : point.x < edge.left + 40 ? -8 : 0
      if (push && last) {
        const before = root.current!.scrollLeft
        root.current!.scrollLeft += push
        if (root.current!.scrollLeft !== before) update()
      }
      frame = requestAnimationFrame(scroll)
    }
    const begin = () => {
      lifting.current = true
      getSelection()?.removeAllRanges()
      update()
      frame = requestAnimationFrame(scroll)
    }
    const hold = touch ? setTimeout(begin, 220) : undefined
    // The card's node leaves the page when it changes column. The browser then
    // cancels the pointer, but keeps sending touch events to that node.
    const onTouch = (e: TouchEvent) => {
      if (!last) return
      if (e.cancelable) e.preventDefault()
      point = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      update()
    }
    const onMove = (e: PointerEvent) => {
      if (touch && last) return
      point = { x: e.clientX, y: e.clientY }
      const far = Math.hypot(point.x - from.x, point.y - from.y) > 5
      if (last) update()
      else if (far && touch) end()
      else if (far) begin()
    }
    const end = () => {
      clearTimeout(hold)
      cancelAnimationFrame(frame)
      removeEventListener("pointermove", onMove)
      removeEventListener("pointerup", drop)
      removeEventListener("pointercancel", cancel)
      node.removeEventListener("touchmove", onTouch)
      node.removeEventListener("touchend", drop)
      node.removeEventListener("touchcancel", end)
      removeEventListener("keydown", onKey, true)
      lifting.current = false
      removeEventListener("contextmenu", block)
      setDrag(undefined)
    }
    const cancel = () => {
      if (!(touch && last)) end()
    }
    const drop = () => {
      if (last) {
        // The card settles from where it was let go.
        const board = root.current!.getBoundingClientRect()
        spots.current.set(card.id, { x: last.x - board.left + root.current!.scrollLeft, y: last.y - board.top })
        move(card.id, last.to)
        // Letting go must not count as a click on the card.
        addEventListener("click", swallow, { capture: true, once: true })
        setTimeout(() => removeEventListener("click", swallow, true), 0)
      }
      end()
    }
    const swallow = (e: Event) => {
      e.stopPropagation()
      e.preventDefault()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !last) return
      e.stopPropagation()
      end()
    }
    const block = (e: Event) => last && e.preventDefault()
    addEventListener("pointermove", onMove)
    addEventListener("pointerup", drop)
    addEventListener("pointercancel", cancel)
    if (touch) {
      node.addEventListener("touchmove", onTouch, { passive: false })
      node.addEventListener("touchend", drop)
      node.addEventListener("touchcancel", end)
    }
    addEventListener("keydown", onKey, true)
    addEventListener("contextmenu", block)
    stop.current = end
  }

  const lifted = drag && cards.find((card) => card.id === drag.id)
  return (
    <div
      ref={root}
      role="group"
      aria-label={label}
      className={cn("flex w-full gap-3 overflow-x-auto pb-2 text-[13px]", drag && "cursor-grabbing select-none [&_*]:cursor-grabbing", className)}
    >
      {columns.map((column) => {
        const mates = shown.filter((card) => card.column === column.id)
        return (
          <section
            key={column.id}
            aria-label={column.title}
            className={cn(
              "flex min-w-52 flex-1 flex-col rounded-2xl bg-foreground/[0.03] p-1.5 inset-ring inset-ring-transparent transition-[background-color,box-shadow] duration-200 dark:bg-white/4",
              drag?.to.column === column.id && "bg-blue-500/6 inset-ring-blue-500/25 dark:bg-blue-500/10"
            )}
          >
            <header className="flex h-9 items-center gap-2 pr-1 pl-2.5">
              <span aria-hidden className={cn("size-2 rounded-full", tones[column.tone ?? "gray"].solid)} />
              <h3 className="truncate font-medium">{column.title}</h3>
              <span className="text-muted-foreground tabular-nums">{mates.length}</span>
              {onAdd && (
                <SwankButton variant="ghost" size="icon-sm" aria-label={`Add to ${column.title}`} className="ml-auto" onClick={() => onAdd(column.id)}>
                  <Plus />
                </SwankButton>
              )}
            </header>
            <ul data-column={column.id} className="relative min-h-16 flex-1 space-y-1.5 pt-0.5">
              {mates.map((card) => (
                <li
                  key={card.id}
                  data-card={card.id}
                  tabIndex={0}
                  aria-label={cardLabel(card)}
                  aria-roledescription="Card you can move"
                  aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown Alt+ArrowLeft Alt+ArrowRight"
                  onPointerDown={(event) => onPointerDown(event, card)}
                  onDragStart={(event) => event.preventDefault()}
                  onKeyDown={(event) => onKeyDown(event, card)}
                  className={cn(
                    "relative cursor-grab touch-manipulation rounded-[11px] bg-card p-3 shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-foreground/8 transition-shadow duration-150 [-webkit-touch-callout:none] hover:shadow-[0_2px_8px_-2px_rgb(0_0_0/0.12)] hover:ring-foreground/14 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring pointer-coarse:select-none",
                    drag?.id === card.id &&
                      "bg-foreground/5 shadow-none ring-0 outline-1 -outline-offset-1 outline-foreground/20 outline-dashed hover:shadow-none [&>*]:invisible"
                  )}
                >
                  {renderCard(card)}
                </li>
              ))}
              {mates.length === 0 && (
                <li aria-hidden className="absolute inset-x-0 top-0.5 flex h-16 items-center justify-center rounded-[11px] border border-dashed border-foreground/15 text-xs text-muted-foreground">
                  Drop a card here
                </li>
              )}
            </ul>
          </section>
        )
      })}
      {drag && lifted && (
        <div
          ref={(node) => {
            if (node && !node.matches(":popover-open")) node.showPopover()
          }}
          popover="manual"
          aria-hidden
          className="pointer-events-none fixed inset-auto m-0 overflow-visible bg-transparent text-[13px] text-foreground"
          style={{ left: drag.x, top: drag.y, width: drag.width, height: drag.height }}
        >
          <div className="h-full rotate-2 cursor-grabbing rounded-[11px] bg-card p-3 shadow-[0_4px_8px_-2px_rgb(0_0_0/0.1),0_18px_36px_-8px_rgb(0_0_0/0.28)] ring-1 ring-foreground/12 transition-[rotate,scale] duration-200 starting:scale-98 starting:rotate-0 motion-reduce:rotate-0 dark:shadow-[0_18px_40px_-6px_rgb(0_0_0/0.8)]">
            {renderCard(lifted)}
          </div>
        </div>
      )}
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  )
}
