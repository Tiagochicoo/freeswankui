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

/** Focus a card and press Alt with an arrow key to move it. */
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
  const [drag, setDrag] = React.useState<string>()
  const [over, setOver] = React.useState<{ column: string; before?: string }>()
  const [said, setSaid] = React.useState("")
  const move = (id: string, column: string, before?: string) => {
    const card = cards.find((item) => item.id === id)
    if (!card || before === id) return
    const rest = cards.filter((item) => item.id !== id)
    const at = before ? rest.findIndex((item) => item.id === before) : rest.length
    onCardsChange([...rest.slice(0, at), { ...card, column }, ...rest.slice(at)])
    setSaid(`${cardLabel(card)} moved to ${columns.find((item) => item.id === column)?.title}`)
  }
  const onKeyDown = (event: React.KeyboardEvent, card: Item) => {
    if (!event.altKey) return
    const c = columns.findIndex((column) => column.id === card.column)
    const mates = cards.filter((item) => item.column === card.column)
    const at = mates.indexOf(card)
    if (event.key === "ArrowRight" && columns[c + 1]) move(card.id, columns[c + 1].id)
    else if (event.key === "ArrowLeft" && columns[c - 1]) move(card.id, columns[c - 1].id)
    else if (event.key === "ArrowUp" && at > 0) move(card.id, card.column, mates[at - 1].id)
    else if (event.key === "ArrowDown" && at < mates.length - 1) move(card.id, card.column, mates[at + 2]?.id)
    else return
    event.preventDefault()
  }
  return (
    <div role="group" aria-label={label} className={cn("flex w-full gap-3 overflow-x-auto pb-2 text-[13px]", className)}>
      {columns.map((column) => {
        const mates = cards.filter((card) => card.column === column.id)
        return (
          <section
            key={column.id}
            aria-label={column.title}
            onDragOver={(event) => {
              event.preventDefault()
              if (event.target === event.currentTarget || !(event.target as HTMLElement).closest("li")) setOver({ column: column.id })
            }}
            onDrop={() => {
              if (drag) move(drag, column.id, over?.before)
              setDrag(undefined)
              setOver(undefined)
            }}
            className={cn(
              "flex min-w-52 flex-1 flex-col rounded-2xl bg-muted/50 p-2 transition-colors",
              drag && over?.column === column.id && "bg-blue-500/8"
            )}
          >
            <header className="flex h-8 items-center gap-2 px-2">
              <span aria-hidden className={cn("size-2 rounded-full", tones[column.tone ?? "gray"].solid)} />
              <h3 className="font-medium">{column.title}</h3>
              <span className="text-muted-foreground tabular-nums">{mates.length}</span>
              {onAdd && (
                <SwankButton
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Add to ${column.title}`}
                  className="ml-auto"
                  onClick={() => onAdd(column.id)}
                >
                  <Plus />
                </SwankButton>
              )}
            </header>
            <ul className="min-h-16 flex-1 space-y-2 pt-1">
              {mates.map((card) => (
                <li
                  key={card.id}
                  draggable
                  tabIndex={0}
                  aria-label={cardLabel(card)}
                  onDragStart={() => setDrag(card.id)}
                  onDragEnd={() => {
                    setDrag(undefined)
                    setOver(undefined)
                  }}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setOver({ column: column.id, before: card.id })
                  }}
                  onKeyDown={(event) => onKeyDown(event, card)}
                  className={cn(
                    "relative cursor-grab rounded-xl bg-card p-3 shadow-xs ring-1 ring-border/70 transition-shadow outline-none hover:shadow-sm focus-visible:ring-2 focus-visible:ring-ring active:cursor-grabbing",
                    drag === card.id && "opacity-40",
                    drag &&
                      over?.before === card.id &&
                      "before:absolute before:inset-x-0 before:-top-1.5 before:h-0.5 before:rounded-full before:bg-blue-500"
                  )}
                >
                  {renderCard(card)}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  )
}
