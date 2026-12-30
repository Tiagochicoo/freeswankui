"use client"

import * as React from "react"
import { Croissant, Eye, House, Pencil, Sheet, Users } from "lucide-react"

import { AppShell, AppSidebar, Breadcrumb } from "@/components/swank/app-shell"
import { AvatarStack } from "@/components/swank/avatar"
import { SwankButton } from "@/components/swank/button"
import { Spreadsheet } from "@/components/swank/spreadsheet"
import { ThemeToggle } from "@/components/swank/theme-toggle"
import { cn } from "@/lib/utils"

type Version = { id: string; note: string; who: string; when: string; rows: string[][] }
const base = [
  ["Bread", "18,200", "19,400", "21,100", "24,800"],
  ["Pastry", "11,900", "12,300", "13,800", "16,200"],
  ["Coffee", "9,400", "9,900", "10,100", "11,700"],
  ["Events", "4,100", "3,800", "6,200", "8,900"],
  ["Ingredients", "-12,300", "-12,900", "-13,700", "-15,800"],
  ["Wages", "-14,000", "-14,000", "-14,800", "-15,600"],
  ["Rent", "-3,200", "-3,200", "-3,200", "-3,200"],
  ["", "", "", "", ""],
]
const edit = (rows: string[][], changes: [number, number, string][]) => {
  const copy = rows.map((row) => [...row])
  for (const [r, c, value] of changes) copy[r][c] = value
  return copy
}
const v2 = edit(base, [
  [3, 3, "6,800"],
  [5, 4, "-16,100"],
])
const v3 = edit(v2, [
  [0, 4, "25,600"],
  [1, 4, "17,050"],
  [7, 0, "Repairs"],
  [7, 4, "-640"],
])
const saved: Version[] = [
  { id: "c", note: "Add December actuals", who: "Ines Duarte", when: "Today, 9:40", rows: v3 },
  { id: "b", note: "Correct event income", who: "Marco Silva", when: "Yesterday", rows: v2 },
  { id: "a", note: "First plan", who: "Ines Duarte", when: "Dec 12", rows: base },
]

export function SpreadsheetHistory() {
  const [versions, setVersions] = React.useState(saved)
  const [rows, setRows] = React.useState(v3)
  const [view, setView] = React.useState<string>()
  const at = versions.findIndex((version) => version.id === view)
  const shown = at >= 0 ? versions[at].rows : rows
  const older = at >= 0 ? versions[at + 1]?.rows : versions[0].rows
  const changed = (r: number, c: number) => older !== undefined && older[r]?.[c] !== shown[r][c]
  const count = shown.flatMap((row, r) => row.filter((_, c) => changed(r, c))).length
  const save = () => {
    setVersions([{ id: crypto.randomUUID(), note: `Edit ${count} cells`, who: "Ines Duarte", when: "Just now", rows }, ...versions])
  }
  return (
    <AppShell
      sidebar={
        <AppSidebar
          workspace={{ name: "Harbor Bakery", mark: <Croissant /> }}
          active="Budget 2026"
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
          user={{ name: "Ines Duarte" }}
        />
      }
      title={<Breadcrumb items={["Sheets", "Budget 2026"]} />}
      actions={
        <>
          <AvatarStack names={["Ines Duarte", "Marco Silva"]} className="mr-1 max-sm:hidden" />
          <SwankButton size="sm" variant="primary" disabled={at >= 0 || count === 0} onClick={save}>
            Save version
          </SwankButton>
          <ThemeToggle />
        </>
      }
      aside={
        <div className="flex h-full flex-col text-[13px]">
          <h2 className="flex h-13 shrink-0 items-center border-b border-border/70 px-4 font-medium">Version history</h2>
          <ol className="flex-1 overflow-y-auto p-2">
            <li>
              <button
                type="button"
                aria-pressed={at < 0}
                onClick={() => setView(undefined)}
                className="flex w-full gap-3 rounded-xl p-2.5 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
              >
                <span className="mt-1 size-2.5 rounded-full border-2 border-blue-600 dark:border-blue-400" />
                <span>
                  <span className="block font-medium">Current sheet</span>
                  <span className="text-muted-foreground">You can edit this one</span>
                </span>
              </button>
            </li>
            {versions.map((version) => (
              <li key={version.id} className="relative before:absolute before:-top-3 before:left-[14.5px] before:h-6 before:w-px before:bg-border">
                <button
                  type="button"
                  aria-pressed={view === version.id}
                  onClick={() => setView(version.id)}
                  className="relative flex w-full gap-3 rounded-xl p-2.5 text-left outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring aria-pressed:bg-muted"
                >
                  <span className="mt-1 size-2.5 shrink-0 rounded-full bg-foreground/30" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{version.note}</span>
                    <span className="text-muted-foreground">
                      {version.who}, {version.when}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {at >= 0 && (
            <div className="border-t border-border/70 p-3">
              <SwankButton
                variant="primary"
                className="w-full"
                onClick={() => {
                  setRows(versions[at].rows)
                  setView(undefined)
                }}
              >
                Restore this version
              </SwankButton>
            </div>
          )}
        </div>
      }
    >
      <div className="flex h-full flex-col">
        <div role="status" className="flex h-10 shrink-0 items-center gap-2 border-b border-border/70 px-4 text-xs text-muted-foreground">
          {at >= 0 ? (
            <>
              <Eye className="size-3.5" />
              Viewing "{versions[at].note}". It is read only.
            </>
          ) : (
            <>
              <Pencil className="size-3.5" />
              Editing the current sheet.
            </>
          )}
          <span className="ml-auto flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-emerald-500/25" />
            {count} changed
          </span>
        </div>
        <Spreadsheet
          className="flex-1"
          label="Budget 2026"
          columns={["Line", "Q1", "Q2", "Q3", "Q4"]}
          numeric={[1, 2, 3, 4]}
          rows={shown}
          onRowsChange={setRows}
          readOnly={at >= 0}
          cellClass={(r, c, value) =>
            cn(changed(r, c) && "bg-emerald-500/20", value.startsWith("-") && "text-red-700 dark:text-red-400", c === 0 && "font-medium")
          }
        />
      </div>
    </AppShell>
  )
}
