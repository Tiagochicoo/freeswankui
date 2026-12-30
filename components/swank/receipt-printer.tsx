import * as React from "react"

import { cn } from "@/lib/utils"

type Row = { label: string; value: string }
const keyframes = "@keyframes swank-print { from { transform: translateY(-100%) } to { transform: none } }"

/** A small printer that feeds out a receipt. Drag it down, or use the button, to tear it off and print again. */
export function ReceiptPrinter({ title, lines, total, note, className, ...props }: Omit<React.ComponentProps<"div">, "children" | "title"> & { title: string; lines: Row[]; total: Row; note?: string }) {
  const [copy, setCopy] = React.useState(0)
  const [pull, setPull] = React.useState(0)
  const [torn, setTorn] = React.useState(false)
  const from = React.useRef<number | null>(null)
  const tear = () => {
    if (torn) return
    setTorn(true)
    setTimeout(() => {
      setTorn(false)
      setPull(0)
      setCopy((now) => now + 1)
    }, 700)
  }
  return (
    <div className={cn("w-64 select-none", className)} {...props}>
      <style href="swank-print" precedence="default">{keyframes}</style>
      <div className="relative z-10 rounded-2xl bg-linear-to-b from-zinc-200 to-zinc-300 p-3 shadow-lg ring-1 ring-black/10 dark:from-zinc-700 dark:to-zinc-800 dark:ring-white/10">
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_8px] shadow-emerald-500" />
          <button type="button" onClick={tear} className="rounded-md bg-background/70 px-2 py-0.5 text-[11px] font-medium text-foreground outline-none hover:bg-background focus-visible:ring-2 focus-visible:ring-ring">Tear off</button>
        </div>
        <div className="h-2 rounded-full bg-black/80 shadow-inner" />
      </div>
      <div className="-mt-4 [clip-path:inset(0_-3rem_-40rem_-3rem)] px-5">
        <div
          key={copy}
          className={cn("cursor-grab touch-none bg-white px-4 pt-7 pb-6 font-mono text-xs text-zinc-800 shadow-md active:cursor-grabbing motion-safe:animate-[swank-print_2.4s_steps(22)]", torn && "transition-[translate,rotate,opacity] duration-700 ease-in")}
          style={{
            maskImage: "conic-gradient(from -45deg at bottom, transparent, #000 1deg 89deg, transparent 90deg)",
            maskSize: "10px 100%",
            translate: `0 ${torn ? 260 : pull}px`,
            rotate: torn ? "7deg" : `${pull / 30}deg`,
            opacity: torn ? 0 : 1,
          }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            from.current = event.clientY
          }}
          onPointerMove={(event) => from.current !== null && setPull(Math.max(0, Math.min(90, event.clientY - from.current)))}
          onPointerUp={() => {
            from.current = null
            if (pull > 50) tear()
            else setPull(0)
          }}
          onPointerCancel={() => {
            from.current = null
            setPull(0)
          }}
        >
          <p className="text-center text-sm font-semibold">{title}</p>
          <dl className="mt-3 space-y-1.5 border-t border-dashed border-zinc-300 pt-3">
            {lines.map((row) => <div key={row.label} className="flex justify-between gap-3"><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
            <div className="flex justify-between border-t border-dashed border-zinc-300 pt-2 text-sm font-semibold"><dt>{total.label}</dt><dd>{total.value}</dd></div>
          </dl>
          {note && <p className="mt-4 text-center text-[11px] text-zinc-500">{note}</p>}
        </div>
      </div>
    </div>
  )
}
