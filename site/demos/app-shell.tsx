import * as React from "react"
import { Bell, ChartLine, House, Inbox, Plus, Settings, Sprout, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"

const numbers = [
  ["Orders", "318", "+12%"],
  ["Revenue", "$24,860", "+8%"],
  ["Returns", "7", "-3"],
]
const orders = [
  ["Ana Beck", "Two olive trees", "$184.00", "Packing"],
  ["Tom Reed", "Balcony starter box", "$62.50", "Sent"],
  ["Carla Pinto", "Lavender, tray of 12", "$39.00", "Sent"],
  ["Ryo Tanabe", "Clay pot, large", "$48.00", "Packing"],
]

export default function Demo() {
  const [active, setActive] = React.useState("Home")
  return (
    <AppShell
      className="h-96 w-full rounded-xl ring-1 ring-border"
      sidebar={
        <AppSidebar
          className="w-52"
          workspace={{ name: "Potting Shed", mark: <Sprout />, tint: "bg-emerald-600" }}
          active={active}
          onSelect={setActive}
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Orders", icon: Inbox, badge: 12 },
                { label: "Customers", icon: Users },
                { label: "Reports", icon: ChartLine, items: [{ label: "Sales" }, { label: "Stock" }] },
              ],
            },
            { label: "Shop", items: [{ label: "Settings", icon: Settings }] },
          ]}
          user={{ name: "Mina Okoye", detail: "Owner" }}
        />
      }
      title={<Breadcrumb items={["Potting Shed", active]} />}
      actions={
        <>
          <IconButton label="Notifications" small>
            <Bell />
          </IconButton>
          <SwankButton size="sm" variant="primary">
            <Plus />
            New order
          </SwankButton>
        </>
      }
    >
      {active === "Home" ? (
        <div className="space-y-4 p-4 text-[13px]">
          <dl className="grid grid-cols-3 divide-x divide-border/70 rounded-xl bg-card shadow-xs ring-1 ring-border/70">
            {numbers.map(([name, value, change]) => (
              <div key={name} className="min-w-0 px-4 py-3 max-sm:px-3">
                <dt className="text-xs text-muted-foreground">{name}</dt>
                <dd className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-lg font-semibold tracking-tight tabular-nums">
                  {value}
                  <span className="text-xs font-medium tracking-normal text-emerald-700 dark:text-emerald-400">{change}</span>
                </dd>
              </div>
            ))}
          </dl>
          <section className="rounded-xl bg-card shadow-xs ring-1 ring-border/70">
            <h3 className="flex h-10 items-center border-b border-border/70 px-4 font-medium">Latest orders</h3>
            <ul className="divide-y divide-border/60">
              {orders.map(([who, what, price, state]) => (
                <li key={who} className="flex h-10.5 items-center gap-2.5 px-4">
                  <SwankAvatar name={who} />
                  <span className="font-medium whitespace-nowrap">{who}</span>
                  <span className="min-w-0 flex-1 truncate text-muted-foreground max-sm:hidden">{what}</span>
                  <Badge tone={state === "Sent" ? "green" : "amber"} className="max-sm:ml-auto">{state}</Badge>
                  <span className="w-16 text-right tabular-nums">{price}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : (
        <p className="p-6 text-[13px] text-muted-foreground">{active} goes here.</p>
      )}
    </AppShell>
  )
}
