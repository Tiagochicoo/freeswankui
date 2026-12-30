import * as React from "react"
import { ChartNoAxesColumn, House, Package, ShoppingBasket, Users } from "lucide-react"

import { ShopNav } from "@/components/swank/shop-nav"
import { cn } from "@/lib/utils"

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
    >
      <div className="rounded-2xl bg-background p-3.5 shadow-xs ring-1 ring-border/70">
        <div className="flex items-baseline justify-between">
          <p className="text-muted-foreground">Sold today</p>
          <p className="text-xs font-medium text-emerald-700 tabular-nums dark:text-emerald-400">+12%</p>
        </div>
        <p className="mt-0.5 text-xl font-semibold tracking-tight tabular-nums">$312.40</p>
        <div aria-hidden className="mt-3 flex h-12 items-end gap-1">
          {[22, 38, 31, 64, 82, 58, 71, 100, 46].map((bar, i) => (
            <span key={i} className={cn("flex-1 rounded-t-[3px]", i === 7 ? "bg-emerald-600 dark:bg-emerald-500" : "bg-foreground/12")} style={{ height: `${bar}%` }} />
          ))}
        </div>
      </div>
    </ShopNav>
  )
}
