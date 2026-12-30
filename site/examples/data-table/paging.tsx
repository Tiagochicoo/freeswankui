import * as React from "react"

import { DataTable } from "@/components/swank/data-table"

const rows = Array.from({ length: 34 }, (_, i) => ({ id: `INV-${1034 - i}`, customer: ["Ana Beck", "Idris Kaplan", "Julia Stone"][i % 3], total: 40 + ((i * 37) % 160) }))

export default function Example() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  return (
    <DataTable
      className="w-full"
      label="Invoices"
      noun="invoices"
      defaultPageSize="10"
      rows={rows}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.id}
      selected={selected}
      onSelectedChange={setSelected}
      columns={[
        { id: "id", header: "Invoice", cell: (row) => <span className="font-medium">{row.id}</span>, sortValue: (row) => row.id },
        { id: "customer", header: "Customer", cell: (row) => row.customer, sortValue: (row) => row.customer },
        { id: "total", header: "Total", align: "end", cell: (row) => `$${row.total}.00`, sortValue: (row) => row.total },
      ]}
    />
  )
}
