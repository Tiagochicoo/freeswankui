import type { Doc } from "../doc-types"

export default {
  usage: `import { KanbanBoard } from "@/components/swank/kanban-board"

const [cards, setCards] = useState([
  { id: "1", column: "todo", title: "Pick a paper stock" },
  { id: "2", column: "done", title: "Book the printer" },
])

<KanbanBoard
  label="Print run"
  columns={[
    { id: "todo", title: "To do", tone: "gray" },
    { id: "done", title: "Done", tone: "green" },
  ]}
  cards={cards}
  onCardsChange={setCards}
  cardLabel={(card) => card.title}
  renderCard={(card) => <p>{card.title}</p>}
/>`,
  api: [
    {
      component: "KanbanBoard",
      props: [
        { name: "label", type: "string", description: "Names the board for screen readers." },
        { name: "columns", type: "KanbanColumn[]", description: "The columns, in order. Each has an id, a title and a tone for its dot." },
        { name: "cards", type: "Item[]", description: "All cards in one list. Each needs an id and the id of its column." },
        { name: "onCardsChange", type: "(cards: Item[]) => void", description: "Called with the whole list in its new order after a card lands." },
        { name: "renderCard", type: "(card: Item) => React.ReactNode", description: "Draws the inside of a card. The board draws the surface around it." },
        { name: "cardLabel", type: "(card: Item) => string", description: "Names a card for screen readers." },
        { name: "onAdd", type: "(column: string) => void", description: "Adds a plus button to every column and gets the column's id." },
        { name: "className", type: "string", description: "Extra classes for the board." },
      ],
    },
  ],
  keyboard: [
    { keys: "Alt + Arrow left / right", action: "Moves the card to the next column" },
    { keys: "Alt + Arrow up / down", action: "Moves the card within its column" },
    { keys: "Escape", action: "Puts a card back while you drag it" },
  ],
} satisfies Doc
