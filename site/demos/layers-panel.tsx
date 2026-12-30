import * as React from "react"
import { Image, Stamp, Square, Type } from "lucide-react"

import { type Layer, LayersPanel } from "@/components/swank/layers-panel"
import { Panel } from "@/components/swank/panel"
import { cn } from "@/lib/utils"

import { Poster, sheet } from "../canvas-art"

const start: Layer[] = [
  { id: "stamp", name: "Free entry", icon: <Stamp /> },
  { id: "title", name: "Title", icon: <Type /> },
  { id: "details", name: "Dates", icon: <Type /> },
  { id: "photo", name: "Cover photo", icon: <Image /> },
  { id: "paper", name: "Paper", icon: <Square />, locked: true },
]
/** Where each layer sits on the poster, for the outline. */
const spots: Record<string, string> = {
  stamp: "top-[51%] left-[68%] h-[17%] w-[23%]",
  title: "top-[65%] left-[5%] h-[25%] w-[56%]",
  details: "right-[5%] bottom-[4%] h-[11%] w-[36%]",
  photo: "top-[4%] left-[6%] h-[59%] w-[88%]",
  paper: "inset-0",
}
export default function Demo() {
  const [layers, setLayers] = React.useState(start)
  const [selected, setSelected] = React.useState(["photo"])
  const hidden = start.filter((layer) => !layers.some((one) => one.id === layer.id && !one.hidden)).map((layer) => layer.id)
  return (
    <div className="flex w-full max-w-md items-center justify-center gap-5">
      <div className={`relative aspect-[3/4.1] w-44 shrink-0 rounded-[3px] max-sm:w-28 ${sheet}`}>
        <Poster hide={hidden} className="overflow-hidden rounded-[3px]" />
        {selected.map((id) => (
          <span key={id} aria-hidden className={cn("pointer-events-none absolute ring-[1.5px] ring-brand-500", spots[id])} />
        ))}
      </div>
      <Panel className="w-56 min-w-0 p-1.5 shadow-md">
        <p className="px-2 pt-1.5 pb-2 text-[13px] font-medium">Layers</p>
        <LayersPanel
          layers={layers}
          onLayersChange={setLayers}
          selected={selected}
          onSelect={(id, add) => setSelected((old) => (add ? (old.includes(id) ? old.filter((one) => one !== id) : [...old, id]) : [id]))}
          onRemove={(id) => {
            setLayers((old) => old.filter((layer) => layer.id !== id))
            setSelected((old) => old.filter((one) => one !== id))
          }}
        />
      </Panel>
    </div>
  )
}
