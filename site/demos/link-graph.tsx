import { type GraphNode, LinkGraph } from "@/components/swank/link-graph"

const nodes: GraphNode[] = [
  { id: "home", label: "fernway.example", weight: 2 },
  { id: "blog", label: "/blog", weight: 1.3, color: "var(--color-violet-500)" },
  { id: "docs", label: "/docs", weight: 1.3, color: "var(--color-violet-500)" },
  { id: "pricing", label: "/pricing", color: "var(--color-violet-500)" },
  ...["designweekly", "stackdigest", "makerlog", "toolroom", "smallteams", "openlist", "uinews"].map((label) => ({
    id: label,
    label,
    color: "var(--color-amber-500)",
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
export default function Demo() {
  return <LinkGraph label="Backlinks" nodes={nodes} links={links} />
}
