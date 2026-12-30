import type { Doc } from "../doc-types"

export default {
  usage: `import { KanbanBoard } from "@/components/swank/kanban-board"

<KanbanBoard label={label} columns={columns} cards={cards} onCardsChange={onCardsChange} renderCard={renderCard} cardLabel={cardLabel} />`,
  api: [
    {
      component: "KanbanBoard",
      props: [
        { name: "label", type: "string", description: "The accessible name, shown when the component has a visible label." },
        { name: "columns", type: "KanbanColumn[]", description: "The columns, in order." },
        { name: "cards", type: "Item[]", description: "Required." },
        { name: "onCardsChange", type: "(cards: Item[]) => void", description: "Called with the full list in its new order." },
        { name: "renderCard", type: "(card: Item) => React.ReactNode", description: "Required." },
        { name: "cardLabel", type: "(card: Item) => string", description: "Required." },
        { name: "onAdd", type: "(column: string) => void", description: "Called with what was added." },
      ],
    },
  ],
} satisfies Doc
