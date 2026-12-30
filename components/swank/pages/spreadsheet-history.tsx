"use client"

import * as React from "react"
import { Croissant, Eye, House, Pencil, RotateCcw, Sheet, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Dialog } from "@/components/swank/dialog"
import { EmptyState } from "@/components/swank/empty-state"
import { Spreadsheet } from "@/components/swank/spreadsheet"
import { TextField } from "@/components/swank/text-field"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { toast, Toaster } from "@/components/swank/toaster"
import { cn } from "@/lib/utils"

type Version = { id: string; note: string; who: string; when: string; rows: string[][] }

const columns = ["Line", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Year"]
const year = columns.length - 1
const income: [string, number[]][] = [
  ["Bread", [6100, 5900, 6200, 6300, 6500, 6600, 6800, 6900, 7400, 7900, 8100, 8800]],
  ["Pastry", [3900, 4000, 4000, 4050, 4100, 4150, 4400, 4600, 4800, 5100, 5300, 5800]],
  ["Coffee", [3100, 3100, 3200, 3300, 3300, 3300, 3350, 3300, 3450, 3700, 3900, 4100]],
  ["Wholesale", [2200, 2200, 2400, 2400, 2600, 2600, 2100, 2000, 2700, 2900, 3000, 3200]],
  ["Classes", [640, 960, 960, 640, 640, 320, 0, 0, 960, 1280, 1280, 960]],
  ["Events", [900, 1400, 1800, 1200, 1500, 1100, 2100, 1600, 2500, 1900, 2800, 4200]],
]
const costs: [string, number[]][] = [
  ["Flour and grain", [2100, 2050, 2150, 2200, 2250, 2300, 2350, 2400, 2550, 2700, 2750, 3050]],
  ["Butter and eggs", [1500, 1500, 1550, 1550, 1600, 1600, 1700, 1750, 1850, 1950, 2000, 2250]],
  ["Coffee beans", [780, 780, 800, 820, 820, 820, 840, 830, 860, 920, 970, 1020]],
  ["Wages", [7400, 7400, 7400, 7650, 7650, 7650, 7650, 7650, 7900, 7900, 7900, 8600]],
  ["Rent", [1900, 1900, 1900, 1900, 1900, 1900, 1900, 1900, 1900, 1900, 1900, 1900]],
  ["Power and water", [820, 790, 700, 610, 540, 510, 500, 510, 560, 640, 760, 850]],
  ["Packaging", [310, 300, 320, 320, 330, 340, 350, 350, 380, 410, 430, 520]],
  ["Repairs", [0, 0, 240, 0, 0, 0, 410, 0, 0, 0, 0, 0]],
]
// Where things sit in the sheet. Totals are worked out, everything else can be edited.
const incomeTotal = income.length + 1
const costTop = incomeTotal + 2
const costTotal = costTop + costs.length + 1
const profit = costTotal + 2
const headings = [0, costTop]
const totals = [incomeTotal, costTotal, profit]
const isSum = (r: number, c: number) => totals.includes(r) || (c === year && r < profit)

const read = (value = "") => Number(value.replace(/[$,\s]/g, "")) || 0
const show = (value: number) => value.toLocaleString("en-US")
const blank = () => columns.map(() => "")

/** Tidies typed numbers and works out the totals again. */
function solve(rows: string[][]) {
  const next = rows.map((row, r) =>
    row.map((value, c) =>
      c === 0 || !value.trim() || Number.isNaN(Number(value.replace(/[$,\s]/g, ""))) || totals.includes(r) ? value : show(read(value))
    )
  )
  const sum = (from: number, to: number, c: number) => next.slice(from, to).reduce((all, row) => all + read(row[c]), 0)
  for (let r = 1; r < costTotal; r++)
    if (r !== incomeTotal && r !== incomeTotal + 1 && r !== costTop)
      next[r][year] = show(next[r].slice(1, year).reduce((all, value) => all + read(value), 0))
  for (let c = 1; c <= year; c++) {
    next[incomeTotal][c] = show(sum(1, incomeTotal, c))
    next[costTotal][c] = show(sum(costTop + 1, costTotal, c))
    next[profit][c] = show(read(next[incomeTotal][c]) - read(next[costTotal][c]))
  }
  totals.forEach((r, i) => (next[r][0] = ["Total income", "Total costs", "Profit"][i]))
  return next
}
const line = ([name, values]: [string, number[]]) => [name, ...values.map(show), ""]
const heading = (name: string) => [name, ...blank().slice(1)]
const base = solve([
  heading("Income"),
  ...income.map(line),
  blank(),
  blank(),
  heading("Costs"),
  ...costs.map(line),
  blank(),
  blank(),
  blank(),
  blank(),
  blank(),
])
const edit = (rows: string[][], changes: [number, number, string][]) => {
  const copy = rows.map((row) => [...row])
  for (const [r, c, value] of changes) copy[r][c] = value
  return solve(copy)
}
const second = edit(base, [
  [6, 9, "2,900"],
  [6, 10, "2,300"],
  [6, 11, "3,100"],
])
const third = edit(second, [
  [costTop + 4, 11, "8150"],
  [costTop + 4, 12, "8950"],
])
const fourth = edit(third, [
  [1, 12, "9420"],
  [2, 12, "6130"],
  [3, 12, "4280"],
  [costTop + 1, 12, "3240"],
  [costTop + 8, 12, "640"],
])
const saved: Version[] = [
  { id: "d", note: "Add December actuals", who: "Carla Pinto", when: "Today, 9:40", rows: fourth },
  { id: "c", note: "Holiday shifts", who: "Marco Silva", when: "Yesterday, 17:12", rows: third },
  { id: "b", note: "Correct event income", who: "Marco Silva", when: "Dec 19", rows: second },
  { id: "a", note: "First plan", who: "Carla Pinto", when: "Dec 12", rows: base },
]
/** Cells a person changed. Totals follow on their own, so they do not count. */
const changes = (rows: string[][], older?: string[][]) =>
  older ? rows.flatMap((row, r) => row.filter((value, c) => !isSum(r, c) && value !== (older[r]?.[c] ?? ""))).length : 0
const cells = (count: number) => `${count} ${count === 1 ? "cell" : "cells"}`

export function SpreadsheetHistory() {
  const [active, setActive] = React.useState("Budget 2026")
  const [versions, setVersions] = React.useState(saved)
  const [rows, setRows] = React.useState(fourth)
  const [view, setView] = React.useState<string>()
  const [list, setList] = React.useState(false)
  const [naming, setNaming] = React.useState(false)
  const [note, setNote] = React.useState("")
  const at = versions.findIndex((version) => version.id === view)
  const past = at >= 0 ? versions[at] : undefined
  const shown = past?.rows ?? rows
  const older = past ? versions[at + 1]?.rows : versions[0].rows
  const changed = (r: number, c: number) => older !== undefined && (older[r]?.[c] ?? "") !== shown[r][c]
  const count = changes(shown, older)
  const unsaved = changes(rows, versions[0].rows)

  const sheet = React.useRef<HTMLDivElement>(null)
  React.useEffect(() => {
    if (!view) return
    // Bring the first change into view, it can be far to the right.
    const r = shown.findIndex((row, i) => row.some((_, c) => !isSum(i, c) && changed(i, c)))
    if (r < 0) return
    const c = shown[r].findIndex((_, i) => !isSum(r, i) && changed(r, i))
    sheet.current?.querySelector(`[data-cell="${r}-${c}"]`)?.scrollIntoView({ block: "nearest", inline: "center" })
  }, [view])

  const look = (id?: string) => {
    setView(id)
    setList(false)
  }
  const save = () => {
    setVersions([
      { id: crypto.randomUUID(), note: note.trim() || `Changed ${cells(unsaved)}`, who: "Carla Pinto", when: "Just now", rows },
      ...versions,
    ])
    setNaming(false)
    setNote("")
    toast("Version saved", { tone: "success" })
  }
  const restore = () => {
    if (!past) return
    const before = rows
    setRows(past.rows)
    look()
    toast(`"${past.note}" is the current sheet again`, { action: { label: "Undo", onClick: () => setRows(before) } })
  }

  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Copper Whisk", mark: <Croissant />, tint: "bg-emerald-700" }}
          active={active}
          onSelect={setActive}
          sections={[
            {
              items: [
                { label: "Home", icon: House },
                { label: "Shared", icon: Users },
              ],
            },
            {
              label: "Sheets",
              items: [
                { label: "Budget 2026", icon: Sheet },
                { label: "Price list", icon: Sheet },
                { label: "Shifts", icon: Sheet },
              ],
            },
          ]}
          user={{ name: "Carla Pinto", detail: "Owner" }}
        />
      }
      title={<Breadcrumb items={["Sheets", active]} />}
      actions={
        <>
          <AvatarStack names={["Carla Pinto", "Marco Silva"]} className="mr-1 max-sm:hidden" />
          <SwankButton size="sm" variant="primary" disabled={!!past || !unsaved || active !== "Budget 2026"} onClick={() => setNaming(true)}>
            Save version
          </SwankButton>
          <ThemeToggle />
        </>
      }
      asideLabel="Version history"
      asideOpen={list}
      onAsideOpenChange={setList}
      aside={
        active === "Budget 2026" && (
          <div className="flex h-full flex-col text-[13px]">
            <h2 className="flex h-13 shrink-0 items-center border-b border-border/70 px-4 font-medium">Version history</h2>
            <ol className="flex-1 overflow-y-auto p-2">
              {[undefined, ...versions].map((version, i) => {
                const edits = version ? changes(version.rows, versions[i]?.rows) : unsaved
                return (
                  <li
                    key={version?.id ?? "now"}
                    className="relative not-first:before:absolute not-first:before:-top-6 not-first:before:left-[14.5px] not-first:before:z-10 not-first:before:h-9 not-first:before:w-px not-first:before:bg-foreground/15"
                  >
                    <button
                      type="button"
                      aria-pressed={view === version?.id}
                      onClick={() => look(version?.id)}
                      className="flex w-full gap-3 rounded-xl p-2.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
                    >
                      <span
                        className={cn(
                          "relative z-20 mt-1 size-2.5 shrink-0 rounded-full",
                          version
                            ? "bg-[color-mix(in_oklab,var(--foreground)_30%,var(--background))]"
                            : "border-2 border-brand-600 bg-background dark:border-brand-400"
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex gap-2">
                          <span className="truncate font-medium">{version?.note ?? "Current sheet"}</span>
                          {edits > 0 && (
                            <span className="ml-auto shrink-0 text-xs leading-5 text-emerald-700 tabular-nums dark:text-emerald-400">
                              {cells(edits)}
                            </span>
                          )}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {version ? `${version.who}, ${version.when}` : unsaved ? "Has changes you did not save" : "Everything is saved"}
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        )
      }
    >
      {active !== "Budget 2026" ? (
        <div className="flex h-full items-center justify-center">
          <EmptyState
            icon={<Sheet />}
            title={`${active} goes here`}
            description="This screen shows one sheet. Put your own page behind this link."
            action={
              <SwankButton size="sm" onClick={() => setActive("Budget 2026")}>
                Back to the budget
              </SwankButton>
            }
          />
        </div>
      ) : (
        <div className="flex h-full flex-col">
          <div
            role="status"
            className={cn(
              "flex min-h-11 shrink-0 items-center gap-2 border-b border-border/70 px-4 text-xs text-muted-foreground",
              past && "bg-brand-500/8 text-foreground"
            )}
          >
            {past ? <Eye aria-hidden className="size-3.5 shrink-0" /> : <Pencil aria-hidden className="size-3.5 shrink-0" />}
            <span className="min-w-0 truncate">
              {past ? (
                <>
                  <span className="font-medium">{past.note}</span>
                  <span className="max-sm:hidden">, by {past.who}. You can only read it.</span>
                </>
              ) : (
                "You are editing the current sheet"
              )}
            </span>
            <span className="ml-auto flex shrink-0 items-center gap-1.5 tabular-nums">
              <span aria-hidden className="size-2.5 rounded-[3px] bg-emerald-500/40" />
              {cells(count)} changed
            </span>
            {past && (
              <span className="ml-2 flex shrink-0 gap-1.5">
                <SwankButton size="sm" variant="ghost" className="max-sm:hidden" onClick={() => look()}>
                  Back to current
                </SwankButton>
                <SwankButton size="sm" onClick={restore}>
                  <RotateCcw />
                  Restore
                </SwankButton>
              </span>
            )}
          </div>
          <Spreadsheet
            ref={sheet}
            className="min-h-0 flex-1 [&_thead_th:first-of-type]:left-10 [&_thead_th:first-of-type]:z-30"
            label="Budget 2026"
            columns={columns}
            numeric={columns.map((_, i) => i).slice(1)}
            rows={shown}
            onRowsChange={(next) => setRows(solve(next))}
            readOnly={!!past}
            canAddRows
            cellClass={(r, c, value) =>
              cn(
                // The names stay in view while the months scroll.
                c === 0 && "sticky left-10 z-10 min-w-32 bg-card",
                (isSum(r, c) || headings.includes(r)) && "bg-[color-mix(in_oklab,var(--muted)_45%,var(--card))]",
                (totals.includes(r) || headings.includes(r)) && "font-semibold",
                changed(r, c) && !isSum(r, c) && "bg-[color-mix(in_oklab,var(--color-emerald-500)_20%,var(--card))]",
                value.startsWith("-") && c > 0 && "text-red-700 dark:text-red-400"
              )
            }
          />
        </div>
      )}
      <Dialog
        open={naming}
        onOpenChange={setNaming}
        title="Save this version"
        description={`You changed ${cells(unsaved)}. You can always come back to it.`}
        footer={
          <>
            <SwankButton onClick={() => setNaming(false)}>Cancel</SwankButton>
            <SwankButton variant="primary" onClick={save}>
              Save
            </SwankButton>
          </>
        }
      >
        <form
          onSubmit={(event) => {
            event.preventDefault()
            save()
          }}
        >
          <TextField label="What changed" optional value={note} onValueChange={setNote} />
        </form>
      </Dialog>
      <Toaster />
    </AppShell>
  )
}
