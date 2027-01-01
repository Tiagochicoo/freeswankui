import * as React from "react"

import { type StoreHours, StoreLocator, type StorePlace } from "@/components/swank/store-locator"

const week = (open: number, close: number, saturday: StoreHours = [10, 16]): StoreHours[] => [
  null,
  ...Array.from({ length: 5 }, (): StoreHours => [open, close]),
  saturday,
]
const stores: StorePlace[] = [
  {
    id: "mill",
    name: "Mill Street",
    street: "Mill Street 14",
    x: 41,
    y: 47,
    distance: 0.4,
    hours: week(8, 18),
    phone: "555 0142",
    services: ["Repairs", "Test rides"],
  },
  {
    id: "park",
    name: "Parkside",
    street: "Elm Avenue 3",
    x: 66,
    y: 30,
    distance: 1.1,
    hours: week(10, 19, [10, 18]),
    phone: "555 0177",
    services: ["Rentals", "Kids bikes"],
  },
  { id: "north", name: "North Gate", street: "Tower Road 88", x: 20, y: 26, distance: 1.6, hours: week(9, 15.5), services: ["Repairs"] },
  {
    id: "river",
    name: "Riverbank",
    street: "Quay Walk 21",
    x: 82,
    y: 62,
    distance: 2.3,
    hours: week(7.5, 17),
    phone: "555 0119",
    services: ["Rentals", "Cargo bikes"],
  },
  { id: "bridge", name: "Old Bridge", street: "Bridge End 5", x: 17, y: 62, distance: 2.9, hours: week(12, 20, null), services: ["Test rides"] },
]

export default function Demo() {
  const [store, setStore] = React.useState<string | undefined>("mill")
  return (
    <StoreLocator
      className="max-w-4xl"
      stores={stores}
      value={store}
      onValueChange={setStore}
      now={new Date(2027, 5, 9, 16, 15)}
      you={{ x: 50, y: 53 }}
      onDirections={() => {}}
    />
  )
}
