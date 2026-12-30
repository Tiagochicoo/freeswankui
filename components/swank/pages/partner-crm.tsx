"use client"

import * as React from "react"
import {
  Bird,
  Building2,
  CalendarDays,
  ChevronDown,
  Database,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Search,
  SearchX,
  Trash2,
} from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack, SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { SwankButton } from "@/components/swank/button"
import { DataTable } from "@/components/swank/data-table"
import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { EmptyState } from "@/components/swank/empty-state"
import { FilterMenu, type Filters } from "@/components/swank/filter-menu"
import { NumberInput } from "@/components/swank/number-input"
import { Select } from "@/components/swank/select"
import { SideSheet } from "@/components/swank/side-sheet"
import { TextArea } from "@/components/swank/text-area"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Stage = "New" | "In talks" | "Review" | "Signed" | "Lost"
type Partner = {
  id: string
  name: string
  company: string
  priority: 1 | 2 | 3
  /** What the deal brings in a year, in dollars. */
  value: number
  city: string
  stage: Stage
  next: string
  /** Days since you last spoke. */
  quiet: number
}
const tones = { New: "blue", "In talks": "amber", Review: "violet", Signed: "green", Lost: "gray" } as const
const dots = { New: "bg-brand-500", "In talks": "bg-amber-500", Review: "bg-violet-500", Signed: "bg-emerald-500", Lost: "bg-foreground/30" }
const stages = Object.keys(tones) as Stage[]
const levels = ["Low", "Medium", "High"]
const first: Partner[] = (
  [
    ["Julia Stone", "Northfield Mill", 3, 84500, "Lisbon", "Review", "Answer her contract questions", 1],
    ["Tom Reed", "Reed and Sons", 2, 26800, "Austin", "In talks", "Send the price list", 3],
    ["Ana Beck", "Studio Beck", 1, 9200, "Berlin", "New", "Say hello", 0],
    ["Ryo Tanabe", "Tanabe Ceramics", 3, 118000, "Kyoto", "Signed", "Plan the launch in March", 6],
    ["Leela Varma", "Lantern Labs", 3, 142300, "Berlin", "Review", "Legal has it until Friday", 2],
    ["Idris Kaplan", "Cedar Works", 2, 38750, "Oslo", "In talks", "Call on Monday", 4],
    ["Carla Pinto", "Plum Lane Bakery", 1, 6400, "Lisbon", "Signed", "Ask for a photo of the shop", 12],
    ["Marco Silva", "Silva Olive", 2, 31200, "Lisbon", "New", "Share samples", 1],
    ["Noah Berg", "Bergline", 3, 96700, "Oslo", "In talks", "Visit on January 8", 5],
    ["Aisha Bello", "Bello Textiles", 2, 54100, "Lagos", "Review", "Agree on delivery dates", 2],
    ["Leo Marsh", "Marsh Dairy", 1, 12900, "Austin", "Lost", "Try again in summer", 41],
    ["Britt Nyholm", "Nyholm Glass", 2, 47600, "Oslo", "Signed", "Send the welcome pack", 8],
    ["Hugo Vega", "Vega Foods", 3, 73400, "Austin", "In talks", "Wait for his reply", 16],
    ["Maya Cole", "Cole Paper", 1, 15300, "Berlin", "New", "Find the right contact", 2],
    ["Ivan Petrov", "Petrov Steel", 2, 61800, "Berlin", "Lost", "Chose another supplier", 27],
    ["Nora Quinn", "Quinn Seeds", 1, 8750, "Austin", "In talks", "Share samples", 9],
    ["Felix Hart", "Hart Audio", 2, 29400, "Kyoto", "New", "Book a first call", 3],
    ["Ida Vos", "Fox Freight", 3, 88200, "Lagos", "Signed", "Meet the drivers", 5],
  ] as [string, string, 1 | 2 | 3, number, string, Stage, string, number][]
).map(([name, company, priority, value, city, stage, next, quiet]) => ({ id: company, name, company, priority, value, city, stage, next, quiet }))
const cities = [...new Set(first.map((partner) => partner.city))].sort()

const money = (value: number) => `$${value.toLocaleString("en-US")}`
const ago = (days: number) => (days === 0 ? "Today" : days === 1 ? "Yesterday" : `${days} days ago`)

function Priority({ level }: { level: 1 | 2 | 3 }) {
  return (
    <span role="img" aria-label={`${levels[level - 1]} priority`} title={levels[level - 1]} className="inline-flex items-end gap-0.5">
      {[1, 2, 3].map((n) => (
        <span
          key={n}
          className={cn("w-1 rounded-[1.5px]", n <= level ? "bg-emerald-600 dark:bg-emerald-400" : "bg-foreground/15")}
          style={{ height: 3 + n * 3 }}
        />
      ))}
    </span>
  )
}

export function PartnerCrm() {
  const [active, setActive] = React.useState("Partners")
  const [partners, setPartners] = React.useState(first)
  const [selected, setSelected] = React.useState<Set<string>>(new Set())
  const [query, setQuery] = React.useState("")
  const [filters, setFilters] = React.useState<Filters>({})
  const [picked, setPicked] = React.useState<string>()
  const [open, setOpen] = React.useState(false)
  const [adding, setAdding] = React.useState(false)
  const [draft, setDraft] = React.useState({ name: "", company: "", value: 10000, city: cities[0] })

  const has = (group: string, value: string) => !filters[group]?.length || filters[group].includes(value)
  const found = partners.filter(
    (p) =>
      `${p.name} ${p.company} ${p.next}`.toLowerCase().includes(query.trim().toLowerCase()) &&
      has("City", p.city) &&
      has("Priority", levels[p.priority - 1])
  )
  const rows = found.filter((p) => has("Stage", p.stage))
  const partner = partners.find((p) => p.id === picked)
  const change = (ids: string[], next: Partial<Partner>) => setPartners(partners.map((p) => (ids.includes(p.id) ? { ...p, ...next } : p)))
  const move = (ids: string[], stage: Stage) => {
    const before = partners
    change(ids, { stage })
    setSelected(new Set())
    toast(ids.length === 1 ? `${partners.find((p) => p.id === ids[0])?.name} moved to ${stage}` : `${ids.length} partners moved to ${stage}`, {
      action: { label: "Undo", onClick: () => setPartners(before) },
    })
  }
  const remove = (ids: string[]) => {
    const before = partners
    setPartners(partners.filter((p) => !ids.includes(p.id)))
    setSelected(new Set())
    setOpen(false)
    toast(ids.length === 1 ? `${partners.find((p) => p.id === ids[0])?.name} removed` : `${ids.length} partners removed`, {
      action: { label: "Undo", onClick: () => setPartners(before) },
    })
  }
  const taken = partners.some((p) => p.company.toLowerCase() === draft.company.trim().toLowerCase())
  const ready = Boolean(draft.name.trim() && draft.company.trim() && !taken)
  const add = () => {
    if (!ready) return
    const company = draft.company.trim()
    setPartners([{ ...draft, id: company, name: draft.name.trim(), company, priority: 2, stage: "New", next: "Say hello", quiet: 0 }, ...partners])
    setFilters({})
    setQuery("")
    setAdding(false)
    setDraft({ ...draft, name: "", company: "" })
    toast(`${company} added`, { tone: "success" })
  }

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Meadowlark", mark: <Bird />, tint: "bg-brand-600" }}
          active={active}
          onSelect={setActive}
          sections={[
            {
              items: [
                { label: "Dashboard", icon: LayoutDashboard },
                {
                  label: "Data",
                  icon: Database,
                  items: [{ label: "Partners", badge: partners.length }, { label: "Contracts" }, { label: "Vendors" }],
                },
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
      title={<Breadcrumb items={active === "Partners" ? ["Data", "Partners"] : [active]} />}
      actions={
        <>
          <AvatarStack names={["Lena Fox", "Tom Reed", "Ana Beck", "Idris Kaplan"]} className="mr-1 max-sm:hidden" />
          <SwankButton size="sm" variant="primary" onClick={() => setAdding(true)}>
            <Plus />
            Add partner
          </SwankButton>
          <ThemeToggle />
        </>
      }
    >
      {active !== "Partners" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Database />}
            title={`${active} goes here`}
            description="This screen shows the partner list. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Partners")}>
                Back to partners
              </SwankButton>
            }
          />
        </div>
      ) : (
        <div className="p-4 sm:p-5">
          <ul className="flex gap-px overflow-x-auto rounded-xl bg-border/70 ring-1 ring-border/70 [scrollbar-width:none] max-sm:-mx-4 max-sm:rounded-none">
            {stages.map((stage) => {
              const list = found.filter((p) => p.stage === stage)
              const on = filters.Stage?.length === 1 && filters.Stage[0] === stage
              return (
                <li key={stage} className="min-w-34 flex-1 sm:first:*:rounded-l-xl sm:last:*:rounded-r-xl">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilters({ ...filters, Stage: on ? [] : [stage] })}
                    className="relative h-full w-full bg-card px-4 py-3 text-left text-[13px] outline-none transition-colors hover:bg-[color-mix(in_oklab,var(--muted)_50%,var(--card))] focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
                  >
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <span aria-hidden className={cn("size-2 rounded-full", dots[stage])} />
                      {stage}
                      <span className="ml-auto tabular-nums">{list.length}</span>
                    </span>
                    <span className="mt-1 block text-base font-semibold tracking-[-0.01em] tabular-nums">
                      {money(list.reduce((sum, p) => sum + p.value, 0))}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <div className="my-3 flex flex-wrap items-center gap-2">
            <label className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg px-2.5 text-[13px] ring-1 ring-border focus-within:ring-2 focus-within:ring-ring sm:max-w-60 dark:bg-input/30 pointer-coarse:h-10">
              <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
              <input
                aria-label="Search partners"
                placeholder="Search partners"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="min-w-0 flex-1 bg-transparent outline-none pointer-coarse:text-base"
              />
            </label>
            <FilterMenu
              groups={[
                { name: "Stage", options: stages },
                { name: "City", options: cities },
                { name: "Priority", options: [...levels].reverse() },
              ]}
              value={filters}
              onValueChange={setFilters}
            />
          </div>
          <DataTable
            label="Partners"
            noun="partners"
            rows={rows}
            getRowId={(row) => row.id}
            getRowLabel={(row) => row.name}
            selected={selected}
            onSelectedChange={setSelected}
            defaultPageSize="25"
            empty={
              <EmptyState
                icon={<SearchX />}
                title="No partner fits"
                description="Try another word, or clear the filters."
                action={
                  <SwankButton
                    size="sm"
                    onClick={() => {
                      setQuery("")
                      setFilters({})
                    }}
                  >
                    Show everyone
                  </SwankButton>
                }
              />
            }
            actions={
              <>
                <DropdownMenu
                  label="Move to stage"
                  trigger={
                    <>
                      Move to
                      <ChevronDown />
                    </>
                  }
                  triggerProps={{ size: "sm" }}
                  items={stages.map((label) => ({ label, onSelect: () => move([...selected], label) }))}
                />
                <SwankButton size="sm" onClick={() => remove([...selected])}>
                  <Trash2 />
                  Remove
                </SwankButton>
              </>
            }
            columns={[
              {
                id: "name",
                header: "Contact",
                sortValue: (row) => row.name,
                className: "max-sm:w-full max-sm:max-w-0 max-sm:py-2.5",
                cell: (row) => (
                  <button
                    type="button"
                    onClick={() => {
                      setPicked(row.id)
                      setOpen(true)
                    }}
                    className="group flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-ring max-sm:gap-2.5"
                  >
                    <SwankAvatar aria-hidden name={row.name} className="size-5 text-[8px] max-sm:size-8 max-sm:text-[11px]" />
                    <span className="min-w-0">
                      <span className="block truncate font-medium underline-offset-3 group-hover:underline">{row.name}</span>
                      <span className="block truncate text-xs text-muted-foreground sm:hidden">{row.company}</span>
                    </span>
                  </button>
                ),
              },
              { id: "company", header: "Company", sortValue: (row) => row.company, className: "max-sm:hidden", cell: (row) => row.company },
              {
                id: "stage",
                header: "Stage",
                sortValue: (row) => stages.indexOf(row.stage),
                className: "max-sm:hidden",
                cell: (row) => <Badge tone={tones[row.stage]}>{row.stage}</Badge>,
              },
              {
                id: "priority",
                header: "Priority",
                sortValue: (row) => row.priority,
                className: "max-md:hidden",
                cell: (row) => <Priority level={row.priority} />,
              },
              {
                id: "next",
                header: "Next step",
                className: "max-lg:hidden",
                cell: (row) => <span className="text-muted-foreground">{row.next}</span>,
              },
              {
                id: "quiet",
                header: "Last spoke",
                sortValue: (row) => row.quiet,
                className: "max-lg:hidden",
                cell: (row) => (
                  <span
                    className={cn(
                      "tabular-nums",
                      row.quiet > 14 && row.stage !== "Lost" ? "font-medium text-amber-800 dark:text-amber-300" : "text-muted-foreground"
                    )}
                  >
                    {ago(row.quiet)}
                  </span>
                ),
              },
              { id: "city", header: "City", sortValue: (row) => row.city, className: "max-xl:hidden", cell: (row) => row.city },
              {
                id: "value",
                header: "Per year",
                align: "end",
                sortValue: (row) => row.value,
                className: "pr-4",
                cell: (row) => (
                  <>
                    <span className="font-medium">{money(row.value)}</span>
                    <Badge tone={tones[row.stage]} className="mt-1 ml-auto flex w-fit sm:hidden">
                      {row.stage}
                    </Badge>
                  </>
                ),
              },
            ]}
          />
        </div>
      )}

      <SideSheet
        open={open}
        onOpenChange={setOpen}
        title={partner?.name ?? ""}
        description={partner && `${partner.company}, ${partner.city}`}
        footer={
          partner && (
            <>
              <SwankButton variant="ghost" className="mr-auto" onClick={() => remove([partner.id])}>
                <Trash2 />
                Remove
              </SwankButton>
              <SwankButton variant="primary" onClick={() => setOpen(false)}>
                Done
              </SwankButton>
            </>
          )
        }
      >
        {partner && (
          <div className="space-y-5">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-border/70 ring-1 ring-border/70 *:bg-popover *:p-3">
              {[
                ["Per year", money(partner.value)],
                ["Last spoke", ago(partner.quiet)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="mt-0.5 font-medium tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="grid gap-4 sm:grid-cols-2">
              <Select
                label="Stage"
                value={partner.stage}
                options={stages.map((value) => ({ value, label: value }))}
                onValueChange={(value) => change([partner.id], { stage: value as Stage })}
              />
              <Select
                label="Priority"
                value={levels[partner.priority - 1]}
                options={[...levels].reverse().map((value) => ({ value, label: value }))}
                onValueChange={(value) => change([partner.id], { priority: (levels.indexOf(value) + 1) as 1 | 2 | 3 })}
              />
            </div>
            <TextArea label="Next step" rows={2} value={partner.next} onValueChange={(next) => change([partner.id], { next })} />
            <SwankButton
              className="w-full"
              disabled={partner.quiet === 0}
              onClick={() => {
                change([partner.id], { quiet: 0 })
                toast(`Call with ${partner.name} saved`, { tone: "success" })
              }}
            >
              {partner.quiet === 0 ? "You spoke today" : "Log a call"}
            </SwankButton>
          </div>
        )}
      </SideSheet>

      <SideSheet
        open={adding}
        onOpenChange={setAdding}
        title="Add a partner"
        description="They start in the New stage."
        footer={
          <>
            <SwankButton onClick={() => setAdding(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" disabled={!ready} onClick={add}>
              Add partner
            </SwankButton>
          </>
        }
      >
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            add()
          }}
        >
          <TextField label="Contact" value={draft.name} onValueChange={(name) => setDraft({ ...draft, name })} />
          <TextField
            label="Company"
            value={draft.company}
            onValueChange={(company) => setDraft({ ...draft, company })}
            error={taken ? "This company is already on the list." : undefined}
          />
          <NumberInput
            label="Dollars a year"
            value={draft.value}
            min={0}
            step={1000}
            onValueChange={(value) => setDraft({ ...draft, value: value ?? 0 })}
          />
          <Select
            label="City"
            value={draft.city}
            options={cities.map((value) => ({ value, label: value }))}
            onValueChange={(city) => setDraft({ ...draft, city })}
          />
          <button type="submit" className="hidden" tabIndex={-1} aria-hidden />
        </form>
      </SideSheet>
      <Toaster />
    </AppShell>
  )
}
