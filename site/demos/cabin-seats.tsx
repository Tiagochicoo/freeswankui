import * as React from "react"

import { CabinSeats } from "@/components/swank/cabin-seats"

const taken = "1A 1C 2D 3A 4B 4C 4E 5A 5F 6A 6B 6C 7D 7E 8B 8F 9A 9B 10C 10D 10E 11F 12A 12C 13B 13E 14A 14B 14C 14D 15E 16A 16F".split(" ")

export default function Demo() {
  const [seats, setSeats] = React.useState<Record<string, string>>({ mina: "7A" })
  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-4 shadow-xs ring-1 ring-border/70">
      <CabinSeats
        cabin={[
          { name: "Front cabin", rows: [1, 3], layout: "AC DF", price: 60 },
          { name: "Main cabin", rows: [4, 17], layout: "ABC DEF" },
        ]}
        travelers={[
          { id: "mina", name: "Mina Okoye" },
          { id: "tom", name: "Tom Reed" },
        ]}
        value={seats}
        onValueChange={setSeats}
        taken={taken}
        exitRows={[10]}
        exitPrice={24}
        wings={[8, 12]}
      />
    </div>
  )
}
