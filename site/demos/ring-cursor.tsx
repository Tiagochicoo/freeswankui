import { RingCursor } from "@/components/swank/ring-cursor"

export default function Demo() {
  return (
    <RingCursor idle className="flex h-72 w-full max-w-2xl items-center justify-center gap-10 rounded-2xl ring-1 ring-border">
      <a href="#/components" className="text-2xl font-semibold tracking-[-0.03em]">A link</a>
      <div data-cursor="Open" className="flex h-36 w-44 items-end rounded-xl bg-linear-to-br from-amber-300 to-rose-500 p-4 font-medium text-white">With a label</div>
    </RingCursor>
  )
}
