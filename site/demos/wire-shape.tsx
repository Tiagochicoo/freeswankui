import * as React from "react"

import { SegmentedControl } from "@/components/swank/segmented-control"
import { WireShape } from "@/components/swank/wire-shape"

const shapes = { Gem: "icosahedron", Box: "cube", Kite: "octahedron", Ring: "torus" } as const
type Name = keyof typeof shapes

export default function Demo() {
  const [name, setName] = React.useState<Name>("Gem")
  return (
    <section className="flex w-full max-w-3xl flex-col items-center gap-2 py-2 sm:flex-row sm:justify-between sm:gap-6 sm:pl-4">
      <div className="order-2 max-w-xs text-center sm:order-none sm:text-left">
        <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] text-balance sm:text-5xl">See the part before it exists</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-pretty text-muted-foreground">Turn it over, find the weak corner and send the file to the workshop by lunch.</p>
        <div className="mt-6 flex justify-center sm:justify-start"><SegmentedControl label="Shape" options={Object.keys(shapes)} value={name} onValueChange={(next) => setName(next as Name)} /></div>
      </div>
      <WireShape shape={shapes[name]} className="size-64 shrink-0 sm:size-88" />
    </section>
  )
}
