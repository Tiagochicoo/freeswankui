import * as React from "react"
import { MessageSquare, Paperclip } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge, type Tone } from "@/components/swank/badge"
import { KanbanBoard } from "@/components/swank/kanban-board"

type Card = { id: string; column: string; title: string; who: string; due: string; tag: string; tone: Tone; notes?: number; files?: number }

const start: Card[] = [
  { id: "1", column: "todo", title: "Draft the pricing page", who: "Ana Beck", due: "Jan 4", tag: "Copy", tone: "amber", notes: 3 },
  { id: "2", column: "todo", title: "Collect customer quotes", who: "Leela Varma", due: "Jan 6", tag: "Research", tone: "violet", files: 2 },
  { id: "5", column: "todo", title: "Check contrast at night", who: "Tom Reed", due: "Jan 8", tag: "Design", tone: "blue" },
  { id: "3", column: "doing", title: "Rebuild the sign-up form", who: "Idris Kaplan", due: "Today", tag: "Build", tone: "green", notes: 8, files: 1 },
  { id: "6", column: "doing", title: "Shoot the studio tour", who: "Julia Stone", due: "Jan 3", tag: "Video", tone: "red", files: 6 },
  { id: "4", column: "done", title: "Pick a new typeface", who: "Ryo Tanabe", due: "Dec 22", tag: "Design", tone: "blue", notes: 12 },
]

export default function Demo() {
  const [cards, setCards] = React.useState(start)
  return (
    <KanbanBoard
      label="Website tasks"
      columns={[
        { id: "todo", title: "To do" },
        { id: "doing", title: "In progress", tone: "blue" },
        { id: "done", title: "Done", tone: "green" },
      ]}
      cards={cards}
      onCardsChange={setCards}
      onAdd={(column) =>
        setCards([...cards, { id: crypto.randomUUID(), column, title: "New task", who: "Mina Okoye", due: "Jan 9", tag: "Idea", tone: "gray" }])
      }
      cardLabel={(card) => card.title}
      renderCard={(card) => (
        <>
          <Badge tone={card.tone}>{card.tag}</Badge>
          <p className="mt-2 leading-[1.125rem] font-medium">{card.title}</p>
          <div className="mt-2.5 flex items-center gap-2.5 text-xs text-muted-foreground tabular-nums [&_svg]:size-3">
            <SwankAvatar name={card.who} className="size-5 text-[8px]" />
            {card.notes && (
              <span className="flex items-center gap-1">
                <MessageSquare aria-label="Comments" />
                {card.notes}
              </span>
            )}
            {card.files && (
              <span className="flex items-center gap-1">
                <Paperclip aria-label="Files" />
                {card.files}
              </span>
            )}
            <span className="ml-auto">{card.due}</span>
          </div>
        </>
      )}
    />
  )
}
