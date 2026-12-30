import * as React from "react"

import { BranchGraph } from "@/components/swank/branch-graph"

const rows = [
  { id: "a", text: "Start the spring menu" },
  { id: "b", text: "Try a rye bun", lane: 1, tone: "violet" as const, parents: ["a"] },
  { id: "c", text: "Update the prices", parents: ["a"] },
  { id: "d", text: "Photograph the bun", lane: 1, tone: "violet" as const, parents: ["b"] },
  { id: "e", text: "Test a lemon tart", lane: 2, tone: "amber" as const, parents: ["c"] },
  { id: "f", text: "Add the rye bun", parents: ["c", "d"] },
  { id: "g", text: "Print the menu", parents: ["f", "e"] },
]
export default function Demo() {
  const [selected, setSelected] = React.useState("f")
  return <BranchGraph className="max-w-sm" label="History" rows={rows} selected={selected} onSelect={setSelected} renderRow={(row) => row.text} />
}
