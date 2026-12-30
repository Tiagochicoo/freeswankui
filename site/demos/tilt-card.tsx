import { Wifi } from "lucide-react"

import { TiltCard } from "@/components/swank/tilt-card"

export default function Demo() {
  return (
    <TiltCard className="flex h-52 w-84 max-w-full flex-col justify-between rounded-2xl bg-linear-to-br from-indigo-500 via-violet-600 to-fuchsia-600 p-6 text-white shadow-2xl shadow-violet-500/30">
      <div className="flex translate-z-8 items-center justify-between">
        <span className="text-lg font-semibold tracking-tight">Tin Can Savings</span>
        <Wifi aria-hidden className="size-5 rotate-90" />
      </div>
      <div className="translate-z-12">
        <p className="font-mono text-lg tracking-widest">0000 0000 0000 0000</p>
        <p className="mt-2 flex justify-between text-xs text-white/80"><span>Sample Card</span><span>12/34</span></p>
      </div>
    </TiltCard>
  )
}
