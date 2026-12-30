import * as React from "react"
import { CalendarDays, Hexagon, Store, Warehouse } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { TwinNav } from "@/components/swank/twin-nav"

export default function Demo() {
  const [active, setActive] = React.useState("honey")
  return (
    <TwinNav
      mark={<Hexagon className="fill-amber-400 text-amber-600" />}
      active={active}
      onSelect={setActive}
      areas={[
        {
          id: "hives",
          label: "Hives",
          icon: <Warehouse />,
          action: { label: "Add a hive", onSelect: () => {} },
          groups: [
            {
              items: [
                { id: "all", label: "All hives", meta: "12" },
                { id: "honey", label: "Ready to harvest", meta: "3" },
              ],
            },
            {
              label: "Places",
              items: [
                { id: "roof", label: "Library roof", meta: "5", color: "#e0a43a" },
                { id: "orchard", label: "Pear orchard", meta: "4", color: "#4f8f6b" },
                { id: "canal", label: "Canal side", meta: "3", color: "#4b80b8" },
              ],
            },
          ],
        },
        {
          id: "visits",
          label: "Visits",
          icon: <CalendarDays />,
          dot: true,
          groups: [
            {
              label: "This week",
              items: [
                { id: "mon", label: "Roof check", meta: "Mon" },
                { id: "thu", label: "Mite count", meta: "Thu" },
              ],
            },
            { label: "Later", items: [{ id: "jun", label: "Swarm season", meta: "June" }] },
          ],
        },
        {
          id: "shop",
          label: "Honey sales",
          icon: <Store />,
          groups: [
            {
              items: [
                { id: "orders", label: "Orders", meta: "18" },
                { id: "jars", label: "Jars left", meta: "240" },
              ],
            },
          ],
        },
      ]}
    >
      <SwankAvatar name="Idris Kaplan" className="size-8" />
    </TwinNav>
  )
}
