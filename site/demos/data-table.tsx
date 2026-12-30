import * as React from "react"

import { DataTable } from "@/components/swank/data-table"

const plans = [
  { name: "Starter", seats: 3, price: 0 },
  { name: "Team", seats: 20, price: 48 },
  { name: "Studio", seats: 60, price: 120 },
]

export default function Demo() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  return (
    <DataTable
      className="w-full"
      label="Plans"
      noun="plans"
      rows={plans}
      getRowId={(row) => row.name}
      getRowLabel={(row) => row.name}
      selected={selected}
      onSelectedChange={setSelected}
      columns={[
        { id: "name", header: "Plan", cell: (row) => row.name, sortValue: (row) => row.name },
        { id: "seats", header: "Seats", cell: (row) => row.seats, sortValue: (row) => row.seats },
        { id: "price", header: "Price", cell: (row) => `$${row.price}`, sortValue: (row) => row.price },
      ]}
    />
  )
}
