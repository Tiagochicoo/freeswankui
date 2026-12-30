import * as React from "react"

import { BagDrawer, type BagLine } from "@/components/swank/blocks/bag-drawer"

export default function Demo() {
  const [lines, setLines] = React.useState<BagLine[]>([
    { id: "1", name: "Reading lamp", note: "Honey", price: 89, count: 1, kind: "lamp", color: "#d9a441" },
    { id: "2", name: "Morning mug", note: "Lake", price: 24, count: 2, kind: "mug", color: "#5b86a8" },
  ])
  return (
    <div className="w-full p-4">
      <BagDrawer lines={lines} onLinesChange={setLines} freeFrom={160} delivery={8} vouchers={{ TEATIME: 0.1 }} />
    </div>
  )
}
