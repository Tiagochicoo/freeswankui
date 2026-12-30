import * as React from "react"

import { ShopCard } from "@/components/swank/shop-card"

export default function Demo() {
  const [saved, setSaved] = React.useState(true)
  return (
    <ShopCard
      className="max-w-60"
      saved={saved}
      onSavedChange={setSaved}
      onAdd={() => {}}
      item={{
        id: "1",
        name: "Morning mug",
        note: "Holds two cups, really",
        price: 24,
        kind: "mug",
        tag: "Hand thrown",
        colors: [
          { name: "Rust", value: "#c96f4a" },
          { name: "Lake", value: "#5b86a8" },
          { name: "Fern", value: "#5f8f6b" },
        ],
      }}
    />
  )
}
