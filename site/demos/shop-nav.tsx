import * as React from "react"
import { ChartNoAxesColumn, House, Package, ShoppingBasket, Users } from "lucide-react"

import { ShopNav } from "@/components/swank/shop-nav"

export default function Demo() {
  const [active, setActive] = React.useState("unsent")
  return (
    <ShopNav
      shop={{ name: "Pip & Peel", note: "Open until six", open: true }}
      active={active}
      onSelect={setActive}
      suggestions={["Which jam sold best last week?", "Who has not paid yet?", "What should I cook on Monday?"]}
      onAsk={async (question) => {
        await new Promise((done) => setTimeout(done, 1300))
        return question.includes("jam")
          ? "Quince, by a mile: 46 jars. Plum came second with 19, and nobody touched the tomato."
          : question.includes("paid")
            ? "Two people. The Lark Café owes $84 from Tuesday, and Romy Keller owes $12."
            : "You have 9 kg of pears that turn soft on Wednesday. I would start there."
      }}
      items={[
        { id: "home", label: "Home", icon: <House /> },
        {
          id: "orders",
          label: "Orders",
          icon: <ShoppingBasket />,
          badge: "6 new",
          items: [
            { id: "unsent", label: "Waiting to go" },
            { id: "sent", label: "Sent" },
            { id: "back", label: "Came back" },
          ],
        },
        {
          id: "jars",
          label: "Jars",
          icon: <Package />,
          items: [
            { id: "stock", label: "On the shelf" },
            { id: "recipes", label: "Recipes" },
          ],
        },
        { id: "people", label: "Customers", icon: <Users /> },
        { id: "numbers", label: "Numbers", icon: <ChartNoAxesColumn /> },
      ]}
    />
  )
}
