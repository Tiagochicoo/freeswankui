import * as React from "react"
import { Bus, ShoppingBasket, Ticket, Utensils } from "lucide-react"

import { type BudgetPot, BudgetPots } from "@/components/swank/budget-pots"

const first: BudgetPot[] = [
  { id: "food", name: "Groceries", icon: <ShoppingBasket />, budget: 480, spent: 262 },
  { id: "out", name: "Eating out", icon: <Utensils />, budget: 160, spent: 184 },
  { id: "ride", name: "Getting around", icon: <Bus />, budget: 120, spent: 96 },
  { id: "fun", name: "Fun", icon: <Ticket />, budget: 200, spent: 65 },
]

export default function Demo() {
  const [pots, setPots] = React.useState(first)
  return <BudgetPots className="max-w-sm" pots={pots} onPotsChange={setPots} month={0.6} />
}
