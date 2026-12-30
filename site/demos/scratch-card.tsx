import * as React from "react"
import { Check, Copy, RotateCcw } from "lucide-react"

import { ScratchCard } from "@/components/swank/scratch-card"
import { images } from "../sample-images"

export default function Demo() {
  const [round, setRound] = React.useState(0)
  const [won, setWon] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  return (
    <div className="w-full max-w-84 rounded-3xl bg-[#17382f] p-3 text-[#f7efdc] shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.2),0_22px_40px_-16px_rgb(10_40_32/0.6)] ring-1 ring-black/20 dark:ring-white/10">
      <div className="flex items-end justify-between px-2 pt-1.5 pb-3.5">
        <div>
          <p className="text-xl leading-none font-semibold tracking-tight">Weekend away</p>
          <p className="mt-1.5 text-xs text-[#f7efdc]/75">Every tenth card wins a night by the lake</p>
        </div>
        <p className="font-mono text-[11px] text-[#f7efdc]/75 tabular-nums">No. 004{round + 7}</p>
      </div>
      <ScratchCard key={round} hint="Scratch with a coin" onReveal={() => setWon(true)} className="h-46 w-full bg-[#f7efdc] text-[#17382f] ring-0">
        <img src={images[1].src} alt="" className="absolute inset-0 size-full rounded-2xl object-cover" />
        <span className="absolute inset-0 rounded-2xl bg-linear-to-t from-[#06201c]/90 via-[#06201c]/35 to-transparent" />
        <div className="relative mt-auto w-full p-4 text-left text-white">
          <p className="text-2xl leading-none font-semibold tracking-tight">Two nights, on us</p>
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <span className="text-xs text-white/85">Lake cabin for two</span>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText("LAKE-2N-7Q4").catch(() => {})
                setCopied(true)
              }}
              className="flex h-8 items-center gap-2 rounded-lg bg-white px-2.5 font-mono text-xs font-semibold text-[#17382f] outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#17382f]"
            >
              LAKE-2N-7Q4 {copied ? <Check aria-label="Copied" className="size-3.5" /> : <Copy aria-label="Copy" className="size-3.5" />}
            </button>
          </div>
        </div>
      </ScratchCard>
      <div className="flex h-10 items-center justify-between px-2 pt-2 text-xs text-[#f7efdc]/75">
        <span>{won ? "Claim within 30 days" : "Win a stay, or a coffee"}</span>
        <button
          type="button"
          onClick={() => {
            setRound(round + 1)
            setWon(false)
            setCopied(false)
          }}
          className="flex h-8 items-center gap-1.5 rounded-lg px-2 font-medium text-[#f7efdc] outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#f7efdc]"
        >
          <RotateCcw aria-hidden className="size-3.5" />New card
        </button>
      </div>
    </div>
  )
}
