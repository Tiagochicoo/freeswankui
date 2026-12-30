import * as React from "react"

import { SwankAvatar } from "@/components/swank/avatar"
import { Badge } from "@/components/swank/badge"
import { BranchGraph, type BranchRow } from "@/components/swank/branch-graph"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"

type Change = BranchRow & { text: string; who: string; when: string; tag?: string }
const rows: Change[] = [
  { id: "a", text: "Start the spring menu", who: "Ana Beck", when: "Mon" },
  { id: "b", text: "Try a rye bun", who: "Tom Reed", when: "Mon", lane: 1, tone: "violet", parents: ["a"], tag: "rye-bun" },
  { id: "c", text: "Update the prices", who: "Ana Beck", when: "Tue", parents: ["a"] },
  { id: "d", text: "Photograph the bun", who: "Julia Stone", when: "Tue", lane: 1, tone: "violet", parents: ["b"] },
  { id: "e", text: "Test a lemon tart", who: "Ryo Tanabe", when: "Wed", lane: 2, tone: "amber", parents: ["c"], tag: "lemon-tart" },
  { id: "f", text: "Add the rye bun", who: "Tom Reed", when: "Thu", parents: ["c", "d"] },
  { id: "g", text: "Print the menu", who: "Ana Beck", when: "Fri", parents: ["f", "e"], live: true },
]

export default function Demo() {
  const [selected, setSelected] = React.useState("f")
  const current = rows.find((row) => row.id === selected) ?? rows[0]
  const from = (current.parents ?? []).map((id) => rows.find((row) => row.id === id)?.text)
  return (
    <Panel className="w-full max-w-md">
      <PanelHeader title="Spring menu" description="7 changes on 3 branches" />
      <BranchGraph
        className="border-t border-border/70 p-2"
        label="History"
        rows={rows}
        selected={selected}
        onSelect={setSelected}
        renderRow={(row) => (
          <span className="flex min-w-0 flex-1 items-center gap-2">
            <span className="truncate">{row.text}</span>
            {row.tag && <Badge tone={row.tone}>{row.tag}</Badge>}
            <SwankAvatar name={row.who} className="ml-auto size-5" />
            <span className="w-7 text-right text-xs text-muted-foreground">{row.when}</span>
          </span>
        )}
      />
      <PanelFooter>
        <span className="min-w-0 truncate">{from.length ? `Follows ${from.join(" and ")}` : "The first change"}</span>
        <span className="shrink-0">{current.who}</span>
      </PanelFooter>
    </Panel>
  )
}
