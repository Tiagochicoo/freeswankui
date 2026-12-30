import * as React from "react"

import { useEvery } from "@/components/swank/letters"
import { cn } from "@/lib/utils"

const tones = {
  light: { side: "#e6e6ea", top: "#f7f7f8", edge: "#ffffff", ink: "#2b2b30" },
  dark: { side: "#232327", top: "#46464d", edge: "#7a7a84", ink: "#f4f4f5" },
}

/** Four sloped sides around a dished top, lit from above. */
function sides(color: string) {
  const to = (share: number, other: string) => `color-mix(in oklab, ${color} ${share}%, ${other})`
  return `conic-gradient(from 55deg, ${to(78, "black")} 0 10%, ${to(70, "black")} 17%, ${to(74, "black")} 25% 34%, ${to(82, "black")} 42%, ${to(94, "black")} 49% 60%, ${to(80, "white")} 71%, ${to(62, "white")} 78% 92%, ${to(78, "black")})`
}

/** Spells a word on sculpted keyboard keys. They go down one by one, when you type, and when you press them. */
export function KeyRow({
  text,
  auto = true,
  listen = true,
  accents = [],
  color = "#5b5bd6",
  tray = true,
  onKeyPress,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "onKeyPress"> & {
  text: string
  auto?: boolean
  listen?: boolean
  /** Letters, by position, whose caps take the accent color. */
  accents?: number[]
  color?: string
  /** The metal tray the keys sit in. */
  tray?: boolean
  onKeyPress?: (key: string, index: number) => void
}) {
  const keys = [...text]
  const [turn, setTurn] = React.useState(-1)
  const [typed, setTyped] = React.useState<string | null>(null)
  const [held, setHeld] = React.useState(-1)
  useEvery(190, auto && held < 0 && !typed, () => setTurn((now) => (now + 1) % (keys.length + 8)))
  React.useEffect(() => {
    if (!listen) return
    const down = (event: KeyboardEvent) => setTyped(event.key.toLowerCase())
    const up = () => setTyped(null)
    addEventListener("keydown", down)
    addEventListener("keyup", up)
    addEventListener("blur", up)
    return () => {
      removeEventListener("keydown", down)
      removeEventListener("keyup", up)
      removeEventListener("blur", up)
    }
  }, [listen])
  return (
    <div
      role="img"
      aria-label={text}
      className={cn(
        "flex w-fit max-w-full flex-wrap justify-center gap-[0.18em] text-2xl select-none",
        tray && "rounded-[0.95em] bg-linear-to-b from-[#d9d9de] to-[#bdbdc5] p-[0.42em] shadow-[inset_0_0.06em_0_white,inset_0_-0.12em_0.1em_rgb(0_0_0/0.14),0_0.1em_0.1em_rgb(0_0_0/0.12),0_0.9em_1.4em_-0.5em_rgb(0_0_0/0.35)] ring-1 ring-black/10 dark:from-[#38383e] dark:to-[#1f1f23] dark:shadow-[inset_0_0.05em_0_rgb(255_255_255/0.2),0_1em_1.6em_-0.4em_black] dark:ring-black",
        className
      )}
      {...props}
    >
      {/* The well the caps drop into. */}
      <div className={cn("flex max-w-full flex-wrap justify-center gap-[0.14em]", tray && "rounded-[0.62em] bg-[#8f8f99] p-[0.14em] shadow-[inset_0_0.12em_0.22em_rgb(0_0_0/0.45),0_0.05em_0_rgb(255_255_255/0.6)] dark:bg-[#0b0b0d] dark:shadow-[inset_0_0.12em_0.25em_black,0_0.04em_0_rgb(255_255_255/0.12)]")}>
        {keys.map((key, i) =>
          key === " " ? (
            <span key={i} className="w-[1em]" />
          ) : (
            <span
              key={i}
              aria-hidden
              data-down={turn === i || held === i || typed === key.toLowerCase() || undefined}
              onPointerDown={() => {
                setHeld(i)
                onKeyPress?.(key, i)
              }}
              onPointerUp={() => setHeld(-1)}
              onPointerLeave={() => setHeld(-1)}
              className="group/key relative block size-[2.5em] cursor-pointer touch-manipulation"
            >
              {(["light", "dark"] as const).map((mode) => {
                const accent = accents.includes(i)
                const tone = tones[mode]
                const side = accent ? `color-mix(in oklab, ${color} 88%, black)` : tone.side
                const top = accent ? color : tone.top
                return (
                  <span
                    key={mode}
                    className={cn(
                      "absolute inset-0 rounded-[0.42em] shadow-[0_0.22em_0.22em_-0.04em_rgb(0_0_0/0.5),0_0.4em_0.5em_rgb(0_0_0/0.22)] transition-[translate,box-shadow,filter] duration-180 ease-[cubic-bezier(0.3,1.9,0.5,1)] group-data-down/key:translate-y-[0.17em] group-data-down/key:shadow-[0_0.04em_0.06em_rgb(0_0_0/0.6)] group-data-down/key:brightness-94 group-data-down/key:duration-60 motion-reduce:transition-none",
                      mode === "light" ? "dark:hidden" : "hidden dark:block"
                    )}
                    style={{ background: sides(side) }}
                  >
                    {/* The top is narrower than the base and dips in the middle. */}
                    <span
                      className="absolute inset-x-[0.27em] top-[0.13em] bottom-[0.46em] rounded-[0.36em]"
                      style={{
                        background: `radial-gradient(120% 90% at 50% 115%, rgb(255 255 255 / ${mode === "light" && !accent ? 0.95 : 0.16}), transparent 70%), linear-gradient(90deg, rgb(0 0 0 / 0.09), transparent 28% 72%, rgb(0 0 0 / 0.07)), linear-gradient(color-mix(in oklab, ${top} 88%, black), ${top} 65%)`,
                        boxShadow: `inset 0 -0.035em 0 ${accent ? "rgb(255 255 255 / 0.45)" : tone.edge}, 0 0.03em 0.06em rgb(0 0 0 / 0.18), 0 -0.02em 0.03em rgb(255 255 255 / ${mode === "light" ? 0.7 : 0.18})`,
                      }}
                    >
                      <span className="absolute inset-0 flex items-center justify-center text-[0.95em] leading-none font-semibold uppercase" style={{ color: accent ? "white" : tone.ink, textShadow: accent || mode === "dark" ? "0 -0.03em 0 rgb(0 0 0 / 0.35)" : "0 0.04em 0 white" }}>
                        {key}
                      </span>
                    </span>
                  </span>
                )
              })}
            </span>
          )
        )}
      </div>
    </div>
  )
}
