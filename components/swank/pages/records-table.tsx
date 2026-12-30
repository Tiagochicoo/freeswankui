"use client"

import * as React from "react"
import { Download, Handshake, Search } from "lucide-react"

import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { ThemeToggle } from "@/components/swank/theme-toggle"

type Item = {
  id: string
  company: string
  stage: string
  meeting: string
  days: number
  owner: string
  status: "Lead" | "Proposal" | "Won" | "Lost"
  value: number
}
const status = { Lead: "amber", Proposal: "blue", Won: "green", Lost: "gray" } as const
const first: Item[] = [
  "Northfield Mill",
  "Gable and Finn",
  "Sprocket Row",
  "Mudlark Pottery",
  "Tin Roof Radio",
  "Velvet Pedal",
  "Nine Acre Farm",
  "Osk Masonry",
  "Snowdrop Inn",
  "Salt and Line",
  "Otter Paints",
  "Tram Maps",
].map((company, i) => ({
  id: String(i),
  company,
  stage: ["First order", "Regular", "Comparing"][i % 3],
  meeting: ["In 30 minutes", "Tomorrow", "In 3 days", "Next month", "None"][i % 5],
  days: [0, 1, 3, 30, 99][i % 5],
  owner: ["Ana Beck", "Idris Kaplan", "Mina Okoye"][i % 3],
  status: (["Lead", "Proposal", "Won", "Lost"] as const)[(i * 3) % 4],
  value: 18000 + ((i * 6421) % 120) * 1000,
}))
const views = {
  "Every shop": () => true,
  "Over $80k": (item: Item) => item.value > 80000,
  "Talking this week": (item: Item) => item.days <= 3,
  Won: (item: Item) => item.status === "Won",
}

export function RecordsTable() {
  const [items, setItems] = React.useState(first)
  const [view, setView] = React.useState<keyof typeof views>("Every shop")
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [query, setQuery] = React.useState("")
  const rows = items.filter(views[view]).filter((item) => item.company.toLowerCase().includes(query.toLowerCase()))
  const download = () => {
    const quote = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
    const csv = [
      ["Company", "Stage", "Meeting", "Owner", "Status", "Value"],
      ...rows.map((r) => [r.company, r.stage, r.meeting, r.owner, r.status, r.value]),
    ]
      .map((row) => row.map(quote).join(","))
      .join("\n")
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }))
    Object.assign(document.createElement("a"), { href: url, download: "records.csv" }).click()
    URL.revokeObjectURL(url)
  }
  return (
    <div className="min-h-dvh bg-background text-sm text-foreground">
      <header className="flex h-13 items-center gap-2 border-b border-border/70 px-4 sm:px-8">
        <span className="text-[13px] text-muted-foreground">Wholesale</span>
        <span className="ml-auto">
          <AvatarStack names={["Ana Beck", "Idris Kaplan", "Mina Okoye"]} />
        </span>
        <SwankButton size="sm" onClick={download}>
          <Download />
          Export
        </SwankButton>
        <ThemeToggle />
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <h1 className="flex items-center gap-3 text-2xl font-semibold tracking-[-0.02em]">
          <Handshake aria-hidden className="size-6 text-muted-foreground" />
          Shops we supply
        </h1>
        <div className="mt-6 mb-3 flex flex-wrap items-center gap-3">
          <SegmentedControl label="View" options={Object.keys(views) as (keyof typeof views)[]} value={view} onValueChange={setView} />
          <label className="ml-auto flex h-8 w-48 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring">
            <Search aria-hidden className="size-3.5 text-muted-foreground" />
            <input
              aria-label="Search records"
              placeholder="Search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>
        </div>
        <DataTable
          label="Records"
          noun="records"
          rows={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.company}
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            {
              id: "company",
              header: "Company",
              sortValue: (row) => row.company,
              cell: (row) => (
                <span className="flex items-center gap-2 font-medium">
                  <SwankAvatar shape="square" name={row.company} className="size-5 text-[8px]" />
                  {row.company}
                </span>
              ),
            },
            { id: "stage", header: "Stage", sortValue: (row) => row.stage, cell: (row) => row.stage },
            {
              id: "meeting",
              header: "Next meeting",
              sortValue: (row) => row.days,
              cell: (row) => <span className={row.days <= 1 ? "font-medium" : "text-muted-foreground"}>{row.meeting}</span>,
            },
            {
              id: "owner",
              header: "Owner",
              cell: (row) => (
                <span className="flex items-center gap-2">
                  <SwankAvatar name={row.owner} className="size-5 text-[8px]" />
                  {row.owner}
                </span>
              ),
            },
            {
              id: "status",
              header: "Status",
              sortValue: (row) => row.status,
              cell: (row) => (
                <DropdownMenu
                  label={`Status of ${row.company}`}
                  trigger={<Badge tone={status[row.status]}>{row.status}</Badge>}
                  triggerProps={{ variant: "ghost", size: "sm", className: "-ml-1 px-1" }}
                  items={(Object.keys(status) as Item["status"][]).map((label) => ({
                    label,
                    checked: label === row.status,
                    onSelect: () => setItems(items.map((item) => (item.id === row.id ? { ...item, status: label } : item))),
                  }))}
                />
              ),
            },
            { id: "value", header: "Value", align: "end", sortValue: (row) => row.value, cell: (row) => `$${row.value.toLocaleString("en-US")}` },
          ]}
        />
        <p className="mt-2 text-[13px] text-muted-foreground tabular-nums">
          Total value ${rows.reduce((sum, row) => sum + row.value, 0).toLocaleString("en-US")}
        </p>
      </main>
    </div>
  )
}
