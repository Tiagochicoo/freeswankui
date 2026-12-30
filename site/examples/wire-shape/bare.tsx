import { WireShape } from "@/components/swank/wire-shape"

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <WireShape core={false} className="size-48" />
      <WireShape shape="torus" className="size-48 text-indigo-500" />
      <WireShape shape="octahedron" colors={["#0e7490", "#34d399", "#fde68a"]} className="size-48 text-emerald-600" />
    </div>
  )
}
