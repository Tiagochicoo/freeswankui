import * as React from "react"

import { cn } from "@/lib/utils"

export type ReceiptRow = { label: string; value: string; note?: string }
const keyframes = `
@keyframes swank-print { from { transform: translateY(-101%) } to { transform: none } }
@keyframes swank-print-busy { 50% { opacity: 0.25 } }`

/** Bars of different widths, the same every time for the same text. */
function Barcode({ code }: { code: string }) {
  let x = 0
  const bars = [...`*${code}*`].flatMap((letter) =>
    Array.from({ length: 4 }, (_, i) => {
      const width = 1 + ((letter.charCodeAt(0) >> i) & 1) * 1.4
      const bar = { x, width }
      x += width + 1 + ((letter.charCodeAt(0) >> (i + 2)) & 1)
      return bar
    })
  )
  return (
    <svg aria-hidden viewBox={`0 0 ${x} 28`} preserveAspectRatio="none" className="h-8 w-full" fill="currentColor">
      {bars.map((bar) => <rect key={bar.x} x={bar.x} width={bar.width} height="28" />)}
    </svg>
  )
}

/** A small printer that feeds out a receipt. Drag it down, or use the button, to tear it off and print again. */
export function ReceiptPrinter({
  title,
  heading,
  lines,
  total,
  note,
  code,
  action = "Tear off",
  onTear,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title"> & {
  title: string
  /** Small print under the title, such as an address or a date. */
  heading?: React.ReactNode
  lines: ReceiptRow[]
  total: ReceiptRow
  note?: string
  /** Printed as a barcode at the end. */
  code?: string
  /** The words on the button. */
  action?: string
  onTear?: () => void
}) {
  const [copy, setCopy] = React.useState(0)
  const [pull, setPull] = React.useState(0)
  const [torn, setTorn] = React.useState(false)
  const [printing, setPrinting] = React.useState(true)
  const from = React.useRef<number | null>(null)
  const timer = React.useRef(0)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const tear = () => {
    if (torn) return
    setTorn(true)
    onTear?.()
    timer.current = window.setTimeout(() => {
      setTorn(false)
      setPull(0)
      setPrinting(true)
      setCopy((now) => now + 1)
    }, 700)
  }
  const drop = () => {
    from.current = null
    if (pull > 44) tear()
    else setPull(0)
  }
  return (
    <div className={cn("w-72 max-w-full select-none", className)} {...props}>
      <style href="swank-print" precedence="default">{keyframes}</style>
      <div className="relative z-10">
        {/* The lid, seen from slightly above. */}
        <div className="mx-2 h-5 rounded-t-[18px] bg-linear-to-b from-[#fbfbfc] to-[#e4e4e8] shadow-[inset_0_1px_0_white] ring-1 ring-black/8 dark:from-[#5b5b63] dark:to-[#45454c] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] dark:ring-black/60" />
        <div className="relative rounded-[18px] rounded-t-xl bg-linear-to-b from-[#f4f4f6] via-[#e3e3e7] to-[#cdcdd3] px-4 pt-3 pb-3.5 shadow-[inset_0_1.5px_0_white,inset_0_-2px_3px_rgb(0_0_0/0.14),0_1px_1px_rgb(0_0_0/0.14),0_14px_24px_-10px_rgb(0_0_0/0.4)] ring-1 ring-black/12 dark:from-[#3f3f46] dark:via-[#313137] dark:to-[#222226] dark:shadow-[inset_0_1.5px_0_rgb(255_255_255/0.2),inset_0_-2px_3px_rgb(0_0_0/0.5),0_16px_28px_-10px_black] dark:ring-black">
          <div className="flex h-8 items-center gap-2.5">
            <span
              aria-hidden
              className={cn("size-2 rounded-full bg-emerald-500 shadow-[inset_0_0.5px_0.5px_rgb(255_255_255/0.9),0_0_7px] shadow-emerald-500/80", printing && "motion-safe:animate-[swank-print-busy_0.28s_steps(2)_infinite]")}
            />
            <span aria-hidden className="flex gap-1">{Array.from({ length: 9 }, (_, i) => <i key={i} className="h-3.5 w-[3px] rounded-full bg-black/22 shadow-[0_1px_0_rgb(255_255_255/0.9)] dark:bg-black/60 dark:shadow-[0_1px_0_rgb(255_255_255/0.12)]" />)}</span>
            <button
              type="button"
              onClick={tear}
              className="ml-auto h-8 rounded-[9px] bg-linear-to-b from-white to-[#ececef] px-3 text-xs font-semibold text-zinc-800 shadow-[inset_0_1px_0_white,0_0_0_1px_rgb(0_0_0/0.14),0_2px_2px_rgb(0_0_0/0.18)] transition-[translate,box-shadow] duration-100 outline-none hover:to-white focus-visible:ring-2 focus-visible:ring-ring active:translate-y-px active:shadow-[inset_0_1px_2px_rgb(0_0_0/0.2),0_0_0_1px_rgb(0_0_0/0.16)] dark:from-[#63636c] dark:to-[#4a4a52] dark:text-white dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_0_0_1px_black,0_2px_2px_rgb(0_0_0/0.5)] dark:hover:to-[#55555e]"
            >
              {action}
            </button>
          </div>
          {/* The mouth, with the toothed bar the paper is torn on. */}
          <div className="mt-3 h-3 overflow-hidden rounded-[5px] bg-[#0c0c0e] shadow-[inset_0_2px_3px_black,0_1px_0_rgb(255_255_255/0.95)] dark:shadow-[inset_0_2px_3px_black,0_1px_0_rgb(255_255_255/0.16)]">
            <div className="mt-[7px] h-[5px] bg-linear-to-b from-[#d9dade] to-[#85868f] [mask:conic-gradient(from_-45deg_at_50%_100%,transparent_90deg,#000_0)_0_0/5px_100%]" />
          </div>
        </div>
      </div>
      <span aria-hidden className="pointer-events-none relative z-30 -mb-7 block h-7 mx-7 bg-linear-to-b from-black/25 to-transparent" />
      <div className="-mt-[18px] px-7 [clip-path:inset(0_-4rem_-40rem_-4rem)]">
        <div
          key={copy}
          onAnimationEnd={(event) => event.target === event.currentTarget && setPrinting(false)}
          className={cn(
            "relative z-20 cursor-grab touch-none [filter:drop-shadow(0_0_0.5px_rgb(0_0_0/0.35))_drop-shadow(0_10px_12px_rgb(0_0_0/0.16))] active:cursor-grabbing motion-safe:animate-[swank-print_2.2s_steps(26)]",
            torn ? "transition-[translate,rotate,opacity] duration-700 ease-in" : pull === 0 && "transition-[translate,rotate] duration-300 ease-out"
          )}
          style={{ translate: `0 ${torn ? 260 : pull}px`, rotate: torn ? "7deg" : `${pull / 45}deg`, transformOrigin: "50% 0", opacity: torn ? 0 : 1 }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            from.current = event.clientY
          }}
          onPointerMove={(event) => from.current !== null && setPull(Math.max(0, Math.min(90, (event.clientY - from.current) * 0.8)))}
          onPointerUp={drop}
          onPointerCancel={drop}
        >
          {/* More paper follows from the roll while it is pulled. */}
          {!torn && <span aria-hidden className="absolute inset-x-0 -top-24 h-24 bg-[#fdfdfb] shadow-[inset_0_-40px_30px_-16px_rgb(0_0_0/0.1)]" />}
          <div
            className="bg-[#fdfdfb] px-4 pt-8 pb-7 font-mono text-[11px] leading-[1.5] text-[#26262b]"
            style={{
              // Dark under the mouth, then the soft roll of the paper.
              backgroundImage: "linear-gradient(rgb(0 0 0 / 0.1) 10px, transparent 44px), linear-gradient(transparent 55%, rgb(0 0 0 / 0.035) 78%, transparent 92%, rgb(0 0 0 / 0.05)), linear-gradient(90deg, rgb(0 0 0 / 0.05), transparent 6% 94%, rgb(0 0 0 / 0.05))",
              maskImage: "conic-gradient(from -45deg at bottom, transparent, #000 1deg 89deg, transparent 90deg)",
              maskSize: "8px 100%",
            }}
          >
            <p className="text-center text-[15px] leading-tight font-bold tracking-tight">{title}</p>
            {heading && <div className="mt-1 text-center text-[#5b5b63]">{heading}</div>}
            <dl className="mt-3 space-y-1 border-t border-dashed border-[#b9b9be] pt-2.5">
              {lines.map((row) => (
                <div key={row.label} className="flex justify-between gap-3">
                  <dt>{row.label}{row.note && <span className="text-[#5b5b63]"> {row.note}</span>}</dt>
                  <dd className="tabular-nums">{row.value}</dd>
                </div>
              ))}
              <div className="mt-2.5! flex items-baseline justify-between border-t border-dashed border-[#b9b9be] pt-2 text-[15px] font-bold"><dt>{total.label}</dt><dd className="tabular-nums">{total.value}</dd></div>
            </dl>
            {code && <div className="mt-3"><Barcode code={code} /><p className="mt-1 text-center text-[10px] tracking-[0.2em] text-[#5b5b63]">{code}</p></div>}
            {note && <p className="mt-2 text-center text-[#5b5b63]">{note}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
