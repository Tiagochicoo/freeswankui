import { WireShape } from "@/components/swank/wire-shape"

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <WireShape />
      <WireShape shape="torus" className="text-indigo-500" />
    </div>
  )
}
