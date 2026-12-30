import * as React from "react"
import { Pause, RotateCw } from "lucide-react"

import { PhoneFrame } from "@/components/swank/phone-frame"
import { cn } from "@/lib/utils"

const finishes = [
  { name: "black", color: "#303135" },
  { name: "silver", color: "#cfd0d3" },
  { name: "glacier", color: "#a3c0d6" },
  { name: "burgundy", color: "#6a1c30" },
]
const splits = [
  { km: "1", pace: "5:12", size: 72 },
  { km: "2", pace: "5:04", size: 80 },
  { km: "3", pace: "4:51", size: 94 },
]

export default function Demo() {
  const [finish, setFinish] = React.useState("glacier")
  const [back, setBack] = React.useState(false)
  return (
    <div className="flex items-center gap-8">
      <PhoneFrame turn={back ? 204 : -26} tilt={7} roll={back ? -2 : 3} finish={finish} time="9:41" screenWidth={402} aria-label="Phone showing a running app" className="w-40">
        <Run />
      </PhoneFrame>
      <div className="flex flex-col items-center gap-1 rounded-full bg-card p-1 shadow-sm ring-1 ring-border">
        <div role="radiogroup" aria-label="Finish" className="flex flex-col gap-1">
          {finishes.map(({ name, color }) => (
            <label key={name} title={name} className="flex size-8 cursor-pointer items-center justify-center rounded-full has-focus-visible:ring-2 has-focus-visible:ring-ring">
              <input type="radio" name="finish" aria-label={name} checked={finish === name} onChange={() => setFinish(name)} className="peer sr-only" />
              <span className={cn("size-5 rounded-full ring-1 ring-black/15 transition-transform dark:ring-white/20", finish === name && "scale-90 outline-2 outline-offset-2 outline-foreground")} style={{ background: color }} />
            </label>
          ))}
        </div>
        <span aria-hidden className="h-px w-4 bg-border" />
        <button type="button" aria-label={back ? "Show the front" : "Show the back"} onClick={() => setBack(!back)} className="flex size-8 items-center justify-center rounded-full text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring">
          <RotateCw className="size-4" />
        </button>
      </div>
    </div>
  )
}

function Run() {
  return (
    <div className="flex h-full flex-col bg-[#f4f3ee] text-zinc-900 dark:bg-[#111312] dark:text-zinc-50">
      <div className="relative h-[430px] shrink-0 overflow-hidden bg-[#dfe6d8] dark:bg-[#1b231e]">
        <svg aria-hidden viewBox="0 0 402 430" className="size-full">
          <path d="M-10 330C80 290 120 350 200 320s120-90 220-60v180H-10Z" className="fill-[#b9d3dc] dark:fill-[#20353d]" />
          <g fill="none" className="stroke-white dark:stroke-white/10" strokeWidth="9"><path d="M-10 190 420 90M90-10l60 330M290-10l-30 290M-10 270l430-70" /><path strokeWidth="4" d="M-10 110 420 20M200-10l10 320M350-10l10 260M30 0l20 300" /></g>
          <path d="M72 300c18-52-2-92 34-122s76 4 104-30 24-60 70-52 46 66 34 104" fill="none" stroke="#ff5a36" strokeWidth="8" strokeLinecap="round" />
          <circle cx="72" cy="300" r="9" fill="#fff" stroke="#ff5a36" strokeWidth="5" />
          <circle cx="314" cy="200" r="24" fill="#ff5a36" opacity=".22" />
          <circle cx="314" cy="200" r="11" fill="#ff5a36" stroke="#fff" strokeWidth="4" />
        </svg>
      </div>
      <div className="relative -mt-10 flex-1 rounded-t-[36px] bg-[#f4f3ee] px-7 pt-7 dark:bg-[#111312]">
        <p className="text-[15px] font-medium text-zinc-500 dark:text-zinc-400">River loop</p>
        <p className="mt-1 text-[68px] leading-none font-semibold tracking-tighter tabular-nums">3.42<span className="ml-2 text-2xl font-medium tracking-normal text-zinc-500 dark:text-zinc-400">km</span></p>
        <dl className="mt-6 flex justify-between">
          {[["Time", "17:21"], ["Pace", "5:04"], ["Heart", "148"]].map(([name, value]) => (
            <div key={name}><dt className="text-sm text-zinc-500 dark:text-zinc-400">{name}</dt><dd className="text-[26px] font-semibold tabular-nums">{value}</dd></div>
          ))}
        </dl>
        <ul className="mt-5 space-y-2.5">
          {splits.map(({ km, pace, size }) => (
            <li key={km} className="flex items-center gap-3 text-[15px] tabular-nums">
              <span className="w-3 text-zinc-500 dark:text-zinc-400">{km}</span>
              <span className="h-2.5 rounded-full bg-[#ff5a36]" style={{ width: `${size * 0.8}%`, opacity: size / 100 }} />
              <span className="ml-auto font-medium">{pace}</span>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex h-16 items-center justify-center gap-2 rounded-full bg-zinc-900 text-lg font-semibold text-white dark:bg-white dark:text-zinc-900"><Pause className="size-5 fill-current" />Pause</div>
      </div>
    </div>
  )
}
