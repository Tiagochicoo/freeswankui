import * as React from "react"

import { type GraphNode, LinkGraph } from "@/components/swank/link-graph"
import { Panel, PanelFooter, PanelHeader } from "@/components/swank/panel"

const nodes: GraphNode[] = [
  { id: "home", label: "fernway.example", weight: 2 },
  { id: "blog", label: "/blog", weight: 1.3, color: "var(--color-violet-500)" },
  { id: "docs", label: "/docs", weight: 1.3, color: "var(--color-violet-500)" },
  { id: "pricing", label: "/pricing", color: "var(--color-violet-500)" },
  ...["designweekly", "stackdigest", "makerlog", "toolroom", "smallteams", "openlist", "uinews"].map((label, i) => ({
    id: label,
    label,
    color: "var(--color-amber-500)",
    detail: `${[412, 388, 145, 96, 71, 254, 60][i]} visits`,
  })),
]
const links: [string, string][] = [
  ["home", "blog"],
  ["home", "docs"],
  ["home", "pricing"],
  ["blog", "designweekly"],
  ["blog", "stackdigest"],
  ["blog", "uinews"],
  ["docs", "makerlog"],
  ["docs", "toolroom"],
  ["pricing", "smallteams"],
  ["home", "openlist"],
  ["docs", "stackdigest"],
]
const kinds = [
  ["Your pages", "bg-violet-500"],
  ["Sites that link to you", "bg-amber-500"],
]
export default function Demo() {
  const [selected, setSelected] = React.useState<string>()
  return (
    <Panel className="w-full">
      <PanelHeader title="Backlinks" description="7 sites send people to 4 pages" className="pb-0" />
      <LinkGraph
        label="Backlinks"
        nodes={nodes}
        links={links}
        selected={selected}
        onSelect={(id) => setSelected(id === selected ? undefined : id)}
        className="aspect-[8/5]"
      />
      <PanelFooter className="justify-start gap-4 py-2.5 text-xs">
        {kinds.map(([name, color]) => (
          <span key={name} className="flex items-center gap-1.5">
            <span aria-hidden className={`size-2 rounded-full ${color}`} />
            {name}
          </span>
        ))}
      </PanelFooter>
    </Panel>
  )
}
