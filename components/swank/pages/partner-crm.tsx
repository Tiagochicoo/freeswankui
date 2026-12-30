"use client"

import * as React from "react"
import { Bird, Building2, CalendarDays, ChevronDown, Database, FileText, LayoutDashboard, MessageSquare, Plus, Search, Trash2 } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { StatusPill } from "@/components/swank/status-pill"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Partner = {
  id: string
  name: string
  company: string
  priority: 1 | 2 | 3
  value: number
  city: string
  stage: "New" | "In talks" | "Review" | "Signed" | "Lost"
  next: string
}
const stages = { New: "info", "In talks": "warning", Review: "purple", Signed: "success", Lost: "neutral" } as const
const names = [
  "Julia Stone",
  "Tom Reed",
  "Ana Beck",
  "Ryo Tanabe",
  "Leela Varma",
  "Idris Kaplan",
  "Carla Pinto",
  "Marco Silva",
  "Lena Fox",
  "Noah Berg",
  "Aisha Bello",
  "Leo Marsh",
  "Britt Nyholm",
  "Hugo Vega",
  "Maya Cole",
  "Ivan Petrov",
  "Nora Quinn",
  "Felix Hart",
]
const companies = [
  "Northfield Mill",
  "Reed and Sons",
  "Studio Beck",
  "Tanabe Ceramics",
  "Lantern Labs",
  "Cedar Works",
  "Plum Lane Bakery",
  "Silva Olive",
  "Fox Freight",
  "Bergline",
  "Bello Textiles",
  "Marsh Dairy",
  "Nyholm Glass",
  "Vega Foods",
  "Cole Paper",
  "Petrov Steel",
  "Quinn Seeds",
  "Hart Audio",
]
const first: Partner[] = names.map((name, i) => ({
  id: String(i),
  name,
  company: companies[i],
  priority: ((i % 3) + 1) as 1 | 2 | 3,
  value: 12000 + ((i * 7919) % 90) * 1000,
  city: ["Lisbon", "Austin", "Berlin", "Kyoto", "Oslo", "Lagos"][i % 6],
  stage: (Object.keys(stages) as Partner["stage"][])[(i * 3) % 5],
  next: ["Call on Monday", "Send contract", "Share samples", "Wait for reply", "Plan a visit"][i % 5],
}))

export function PartnerCrm() {
  const [partners, setPartners] = React.useState(first)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [query, setQuery] = React.useState("")
  const [filters, setFilters] = React.useState<Filters>({})
  const has = (group: string, value: string) => !filters[group]?.length || filters[group].includes(value)
  const rows = partners.filter(
    (p) => `${p.name} ${p.company}`.toLowerCase().includes(query.toLowerCase()) && has("Stage", p.stage) && has("City", p.city)
  )
  const update = (stage: Partner["stage"]) => {
    setPartners(partners.map((p) => (selected.has(p.id) ? { ...p, stage } : p)))
    setSelected(new Set())
  }
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Meadowlark", mark: <Bird />, tint: "bg-blue-600" }}
          active="Partners"
          sections={[
            {
              items: [
                { label: "Dashboard", icon: LayoutDashboard },
                { label: "Data", icon: Database, items: [{ label: "Partners" }, { label: "Contracts" }, { label: "Vendors" }] },
                { label: "Messages", icon: MessageSquare, badge: 3 },
                { label: "Calendar", icon: CalendarDays },
              ],
            },
            {
              label: "Records",
              items: [
                { label: "Documents", icon: FileText },
                { label: "Companies", icon: Building2 },
              ],
            },
          ]}
          user={{ name: "Lena Fox", detail: "Partnerships" }}
        />
      }
      title={<Breadcrumb items={["Data", "Partners"]} />}
      actions={
        <>
          <AvatarStack names={["Lena Fox", "Tom Reed", "Ana Beck", "Idris Kaplan"]} className="mr-1 max-sm:hidden" />
          <SwankButton size="sm" variant="primary">
            <Plus />
            Add partner
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      <div className="space-y-3 p-4">
        <div className="flex min-h-8 flex-wrap items-center gap-2">
          {selected.size > 0 ? (
            <>
              <span className="text-[13px] font-medium">{selected.size} selected</span>
              <DropdownMenu
                label="Move to stage"
                trigger={
                  <>
                    Move to
                    <ChevronDown />
                  </>
                }
                items={(Object.keys(stages) as Partner["stage"][]).map((label) => ({ label, onSelect: () => update(label) }))}
              />
              <SwankButton
                onClick={() => {
                  setPartners(partners.filter((p) => !selected.has(p.id)))
                  setSelected(new Set())
                }}
              >
                <Trash2 />
                Remove
              </SwankButton>
              <SwankButton variant="ghost" onClick={() => setSelected(new Set())}>
                Clear
              </SwankButton>
            </>
          ) : (
            <>
              <label className="flex h-8 w-56 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring">
                <Search aria-hidden className="size-3.5 text-muted-foreground" />
                <input
                  aria-label="Search partners"
                  placeholder="Search partners"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent outline-none"
                />
              </label>
              <FilterMenu
                groups={[
                  { name: "Stage", options: Object.keys(stages) },
                  { name: "City", options: ["Lisbon", "Austin", "Berlin", "Kyoto", "Oslo", "Lagos"] },
                ]}
                value={filters}
                onValueChange={setFilters}
              />
            </>
          )}
        </div>
        <DataTable
          label="Partners"
          noun="partners"
          rows={rows}
          getRowId={(row) => row.id}
          getRowLabel={(row) => row.name}
          selected={selected}
          onSelectedChange={setSelected}
          columns={[
            {
              id: "priority",
              header: "Priority",
              sortValue: (row) => row.priority,
              cell: (row) => (
                <span role="img" aria-label={["Low", "Medium", "High"][row.priority - 1]} className="flex items-end gap-0.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={cn("w-1 rounded-sm", n <= row.priority ? "bg-emerald-600 dark:bg-emerald-400" : "bg-foreground/15")}
                      style={{ height: 3 + n * 3 }}
                    />
                  ))}
                </span>
              ),
            },
            {
              id: "name",
              header: "Contact",
              sortValue: (row) => row.name,
              cell: (row) => (
                <span className="flex items-center gap-2 font-medium">
                  <SwankAvatar name={row.name} className="size-5 text-[8px]" />
                  {row.name}
                </span>
              ),
            },
            { id: "company", header: "Company", sortValue: (row) => row.company, cell: (row) => row.company },
            { id: "value", header: "Value", align: "end", sortValue: (row) => row.value, cell: (row) => `$${row.value.toLocaleString("en-US")}` },
            {
              id: "stage",
              header: "Stage",
              sortValue: (row) => row.stage,
              cell: (row) => (
                <StatusPill appearance="tint" tone={stages[row.stage]}>
                  {row.stage}
                </StatusPill>
              ),
            },
            { id: "city", header: "City", sortValue: (row) => row.city, cell: (row) => row.city },
            { id: "next", header: "Next step", cell: (row) => <span className="text-muted-foreground">{row.next}</span> },
          ]}
        />
      </div>
    </AppShell>
  )
}
