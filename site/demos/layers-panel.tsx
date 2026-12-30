import * as React from "react"
import { Images, Square, Type } from "lucide-react"

import { type Layer, LayersPanel } from "@/components/swank/layers-panel"
import { Panel } from "@/components/swank/panel"

const start: Layer[] = [
  { id: "1", name: "Headline", icon: <Type /> },
  { id: "2", name: "Cover photo", icon: <Images /> },
  { id: "3", name: "Buy button", icon: <Square /> },
  { id: "4", name: "Old price", icon: <Type />, hidden: true },
  { id: "5", name: "Background", icon: <Square />, locked: true },
]
export default function Demo() {
  const [layers, setLayers] = React.useState(start)
  const [selected, setSelected] = React.useState(["2"])
  return (
    <Panel className="w-64 p-1.5">
      <p className="px-2 py-1.5 text-[13px] font-medium">Layers</p>
      <LayersPanel
        layers={layers}
        onLayersChange={setLayers}
        selected={selected}
        onSelect={(id, add) => setSelected((old) => (add ? (old.includes(id) ? old.filter((one) => one !== id) : [...old, id]) : [id]))}
        onRemove={(id) => setLayers((old) => old.filter((layer) => layer.id !== id))}
      />
    </Panel>
  )
}
