import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { KanbanBoard } from "@/components/swank/kanban-board"

export default function Demo() {
  const [cards, setCards] = React.useState([
    { id: "1", column: "todo", title: "Draft the pricing page", who: "Ana Beck", due: "Jan 4" },
    { id: "2", column: "todo", title: "Collect customer quotes", who: "Leela Varma", due: "Jan 6" },
    { id: "3", column: "doing", title: "Rebuild the sign-up form", who: "Idris Kaplan", due: "Today" },
    { id: "4", column: "done", title: "Pick a new typeface", who: "Ryo Tanabe", due: "Dec 22" },
  ])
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
      cardLabel={(card) => card.title}
      renderCard={(card) => (
        <>
          <p className="font-medium">{card.title}</p>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <SwankAvatar name={card.who} className="size-5 text-[8px]" />
            {card.due}
          </div>
        </>
      )}
    />
  )
}
