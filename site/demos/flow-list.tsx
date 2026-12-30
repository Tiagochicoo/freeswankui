import * as React from "react"
import { Droplets, Plus, Ruler, Split, Sprout } from "lucide-react"

import { FlowList, type FlowListLink } from "@/components/swank/flow-list"
import { NodeCard } from "@/components/swank/node-card"

const icons = { soil: <Droplets />, split: <Split />, water: <Sprout />, log: <Ruler />, own: <Plus /> }
type Step = { id: string; kind: keyof typeof icons; title: string; detail: string; tone: "blue" | "amber" | "green" | "violet" | "gray" }

const first: Step[] = [
  { id: "a", kind: "soil", title: "Read the soil", detail: "Bed 4, every hour", tone: "blue" },
  { id: "b", kind: "split", title: "Is it dry?", detail: "Under 22% wet", tone: "amber" },
  { id: "c", kind: "water", title: "Water for 6 minutes", detail: "Valve 4", tone: "green" },
  { id: "e", kind: "log", title: "Write it down", detail: "Garden log", tone: "gray" },
]
const firstLinks: FlowListLink[] = [
  { from: "a", to: "b" },
  { from: "b", to: "c", label: "Yes" },
  { from: "b", to: "e", label: "No" },
  { from: "c", to: "e" },
]

export default function Demo() {
  const [steps, setSteps] = React.useState(first)
  const [links, setLinks] = React.useState(firstLinks)
  const [selected, setSelected] = React.useState("c")
  return (
    <FlowList
      label="Watering"
      className="max-w-88"
      steps={steps}
      links={links}
      nameOf={(step) => step.title}
      onAdd={(from, to) => {
        const id = crypto.randomUUID()
        setSteps([...steps, { id, kind: "own", title: "New step", detail: "Not set up yet", tone: "gray" }])
        const old = links.find((link) => link.from === from && link.to === to)
        setLinks([
          ...links.map((link) => (link === old ? { ...link, to: id } : link)),
          old ? { from: id, to: old.to } : { from, to: id },
        ])
        setSelected(id)
      }}
      renderStep={(step) => (
        <button
          type="button"
          aria-pressed={step.id === selected}
          onClick={() => setSelected(step.id)}
          className="block w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <NodeCard icon={icons[step.kind]} tone={step.tone} title={step.title} subtitle={step.detail} selected={step.id === selected} />
        </button>
      )}
    />
  )
}
