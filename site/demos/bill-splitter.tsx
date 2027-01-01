import * as React from "react"

import { type BillItem, type BillPerson, BillSplitter } from "@/components/swank/bill-splitter"

const people: BillPerson[] = [
  { id: "mina", name: "Mina Okoye" },
  { id: "tom", name: "Tom Reed" },
  { id: "carla", name: "Carla Pinto" },
]
const order: BillItem[] = [
  { id: "bread", name: "Warm bread and olives", price: 950, people: ["mina", "tom", "carla"] },
  { id: "pasta", name: "Mushroom pasta", price: 1680, people: ["mina"] },
  { id: "fish", name: "Grilled trout", price: 2240, people: ["tom"] },
  { id: "cake", name: "Plum cake", price: 875, people: ["mina", "carla"] },
]

export default function Demo() {
  const [items, setItems] = React.useState(order)
  return <BillSplitter className="max-w-sm" people={people} items={items} onItemsChange={setItems} />
}
