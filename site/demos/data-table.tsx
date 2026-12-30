import * as React from "react"
import { Archive, CalendarDays, Shapes, Type } from "lucide-react"

import { SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { StatusPill, type StatusTone } from "@/components/swank/status-pill"

const suppliers: { name: string; kind: string; tone: StatusTone; renews: string; price: number }[] = [
  { name: "Northfield Mill", kind: "Flour", tone: "warning", renews: "2027-03-12", price: 1846 },
  { name: "Bay Dairy", kind: "Milk", tone: "info", renews: "2027-01-04", price: 920 },
  { name: "City Power", kind: "Utilities", tone: "neutral", renews: "2027-08-21", price: 418 },
  { name: "Green Crate", kind: "Produce", tone: "success", renews: "2027-05-02", price: 1130 },
  { name: "Paper & Twine", kind: "Packaging", tone: "purple", renews: "2027-11-18", price: 264 },
  { name: "Oak & Iron", kind: "Repairs", tone: "neutral", renews: "2027-02-27", price: 310 },
  { name: "Tidy Vans", kind: "Delivery", tone: "info", renews: "2027-06-09", price: 1275 },
]
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })

export default function Demo() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set(["Bay Dairy"]))
  const [rows, setRows] = React.useState(suppliers)
  return (
    <DataTable
      className="w-full"
      label="Suppliers"
      noun="suppliers"
      rows={rows}
      defaultSort={{ id: "price", desc: true }}
      actions={
        <SwankButton
          size="sm"
          onClick={() => {
            setRows(rows.filter((row) => !selected.has(row.name)))
            setSelected(new Set())
          }}
        >
          <Archive />
          Archive
        </SwankButton>
      }
      getRowId={(row) => row.name}
      getRowLabel={(row) => row.name}
      selected={selected}
      onSelectedChange={setSelected}
      columns={[
        {
          id: "name",
          header: "Supplier",
          icon: <Type />,
          sortValue: (row) => row.name,
          cell: (row) => (
            <span className="flex items-center gap-2 font-medium">
              <SwankAvatar name={row.name} shape="square" className="size-5" />
              {row.name}
            </span>
          ),
        },
        {
          id: "kind",
          header: "Category",
          icon: <Shapes />,
          cell: (row) => (
            <StatusPill tone={row.tone} appearance="tint">
              {row.kind}
            </StatusPill>
          ),
        },
        {
          id: "renews",
          header: "Renews",
          icon: <CalendarDays />,
          sortValue: (row) => row.renews,
          cell: (row) => <span className="text-muted-foreground tabular-nums">{day.format(new Date(row.renews))}</span>,
        },
        { id: "price", header: "Monthly", align: "end", sortValue: (row) => row.price, cell: (row) => `$${row.price.toLocaleString("en-US")}` },
      ]}
    />
  )
}
