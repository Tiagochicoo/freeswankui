import * as React from "react"

import { type KitchenTicket, KitchenTickets } from "@/components/swank/kitchen-tickets"

const ago = (minutes: number) => Date.now() - minutes * 60000
const start = (): KitchenTicket[] => [
  {
    id: "1",
    place: "Table 7",
    server: "Leela",
    placed: ago(15.4),
    dishes: [
      { id: "a", name: "Lamb shoulder", count: 2, station: "Grill", done: true },
      { id: "b", name: "Charred leeks", count: 1, station: "Grill", allergy: "Nut allergy" },
      { id: "c", name: "Fennel salad", count: 2, station: "Cold", changes: ["Dressing on the side"], done: true },
    ],
  },
  {
    id: "2",
    place: "Table 3",
    server: "Tom",
    placed: ago(9.2),
    dishes: [
      { id: "a", name: "Mushroom risotto", count: 1, station: "Stove" },
      { id: "b", name: "Lamb shoulder", count: 1, station: "Grill", changes: ["Well done"] },
    ],
  },
  {
    id: "3",
    place: "Pick-up",
    server: "Order 118",
    placed: ago(2.6),
    dishes: [
      { id: "a", name: "Mushroom risotto", count: 2, station: "Stove", changes: ["No cheese"] },
      { id: "b", name: "Fennel salad", count: 1, station: "Cold" },
      { id: "c", name: "Plum tart", count: 3, station: "Cold" },
    ],
  },
]

export default function Demo() {
  const [tickets, setTickets] = React.useState(start)
  return <KitchenTickets className="max-w-3xl" tickets={tickets} onTicketsChange={setTickets} />
}
