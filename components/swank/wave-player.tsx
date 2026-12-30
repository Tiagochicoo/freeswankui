import * as React from "react"
import { Pause, Play, RotateCcw, RotateCw } from "lucide-react"

import { cn } from "@/lib/utils"

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
const flat = Array.from({ length: 64 }, () => 0.12)
const speeds = [1, 1.5, 2, 0.75]

/** An audio player with a waveform you can click, drag or move with the arrow keys. */
export function WavePlayer({
  src,
  title,
  by,
  cover,
  peaks,
  skip = 10,
  color = "var(--brand-500)",
  onEnded,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "title" | "onEnded"> & {
  src: string
  title: string
  by?: string
  /** Address of the artwork. */
  cover?: string
  peaks?: number[]
  /** Seconds the two arrows jump. */
  skip?: number
  /** Color of the part that has played. */
  color?: string
  onEnded?: () => void
}) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [read, setRead] = React.useState<number[] | null>(null)
  const [failed, setFailed] = React.useState(false)
  const [speed, setSpeed] = React.useState(1)
  const [hover, setHover] = React.useState<number | null>(null)
  const [{ at, length, playing }, setState] = React.useState({ at: 0, length: 0, playing: false })
  React.useEffect(() => {
    setFailed(false)
    if (peaks) return
    let live = true
    const load = async () => {
      const data = await (await fetch(src)).arrayBuffer()
      const sound = (await new OfflineAudioContext(1, 1, 44100).decodeAudioData(data)).getChannelData(0)
      const size = Math.floor(sound.length / flat.length) || 1
      const loud = flat.map((_, i) => {
        let sum = 0
        for (let j = 0; j < size; j += 8) sum += Math.abs(sound[i * size + j] ?? 0)
        return sum
      })
      const top = Math.max(...loud) || 1
      if (live) setRead(loud.map((value) => Math.max(0.08, value / top)))
    }
    load().catch(() => {})
    return () => {
      live = false
    }
  }, [src, peaks])
  const update = () => {
    const node = audio.current
    if (node) setState({ at: node.currentTime, length: Number.isFinite(node.duration) ? node.duration : 0, playing: !node.paused })
  }
  React.useEffect(() => {
    if (!playing) return
    let frame = requestAnimationFrame(function run() {
      update()
      frame = requestAnimationFrame(run)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing])
  React.useEffect(() => {
    audio.current!.playbackRate = speed
  }, [speed, src])
  const seek = (to: number) => {
    const next = Math.max(0, Math.min(length, to))
    audio.current!.currentTime = next
    setState((now) => ({ ...now, at: next }))
  }
  const bars = peaks ?? read ?? flat
  const done = length ? at / length : 0
  const small = "flex size-9 items-center justify-center rounded-full text-foreground outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-40"
  /** The same bars twice: gray underneath, and in color up to where it has played. */
  const wave = (className: string) => (
    <span className={cn("absolute inset-0 flex gap-[2px]", className)}>
      {bars.map((bar, i) => (
        <span key={i} className="flex h-full min-w-px flex-1 flex-col">
          <i className="flex h-[70%] items-end"><b className="w-full rounded-t-full bg-current transition-[height] duration-500" style={{ height: `${bar * 100}%` }} /></i>
          <i className="mt-px flex h-[30%] items-start opacity-35"><b className="w-full rounded-b-full bg-current transition-[height] duration-500" style={{ height: `${bar * 80}%` }} /></i>
        </span>
      ))}
    </span>
  )
  return (
    <div role="group" aria-label={by ? `${title} by ${by}` : title} className={cn("w-full max-w-md rounded-3xl bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_16px_32px_-16px_rgb(0_0_0/0.22)] ring-1 ring-border dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_16px_32px_-12px_black]", className)} {...props}>
      <audio ref={audio} src={src} preload="metadata" onLoadedMetadata={update} onPlay={update} onPause={update} onSeeked={update} onError={() => setFailed(true)} onEnded={() => { update(); onEnded?.() }} />
      <div className="flex items-center gap-4">
        {cover && <img src={cover} alt="" className="size-20 shrink-0 rounded-2xl object-cover shadow-[0_1px_2px_rgb(0_0_0/0.2),0_8px_16px_-6px_rgb(0_0_0/0.35)]" />}
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg leading-tight font-semibold tracking-tight">{title}</p>
          {by && <p className="mt-0.5 truncate text-sm text-muted-foreground">{by}</p>}
        </div>
        <button
          type="button"
          disabled={failed}
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          onClick={() => (audio.current!.paused ? audio.current!.play().catch(() => {}) : audio.current!.pause())}
          className="flex size-13 shrink-0 items-center justify-center rounded-full bg-primary bg-linear-to-b from-white/20 to-transparent text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_8px_16px_-6px_rgb(0_0_0/0.45)] transition-[scale,filter] outline-none hover:brightness-110 active:scale-94 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:opacity-40"
        >
          {playing ? <Pause aria-hidden className="size-5 fill-current" /> : <Play aria-hidden className="ml-0.5 size-5 fill-current" />}
        </button>
      </div>
      <div
        className="relative mt-4 h-16 rounded-md has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-4 has-focus-visible:ring-offset-card"
        onPointerMove={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          if (event.pointerType === "mouse") setHover(Math.max(0, Math.min(1, (event.clientX - box.left) / box.width)))
        }}
        onPointerLeave={() => setHover(null)}
      >
        <span aria-hidden>
          {wave("text-muted-foreground/40")}
          {hover !== null && <span className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - hover * 100}% 0 0)` }}>{wave("text-muted-foreground/50")}</span>}
          <span className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - done * 100}% 0 0)`, color }}>{wave("")}</span>
          {(done > 0 || playing) && <span className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded-full" style={{ left: `${done * 100}%`, background: color }} />}
          {hover !== null && length > 0 && <span className="absolute -top-2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-[11px] font-medium text-background tabular-nums" style={{ left: `${Math.max(5, Math.min(95, hover * 100))}%` }}>{clock(hover * length)}</span>}
        </span>
        <input
          type="range"
          aria-label={`Position in ${title}`}
          aria-valuetext={`${clock(at)} of ${clock(length)}`}
          disabled={failed}
          min={0}
          max={length || 1}
          step={0.1}
          value={at}
          onChange={(event) => seek(Number(event.target.value))}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
        />
      </div>
      <div className="mt-2 grid grid-cols-[1fr_auto_1fr] items-center text-xs text-muted-foreground tabular-nums">
        <span>{failed ? <span role="alert" className="text-red-700 dark:text-red-400">Can't play this file</span> : clock(at)}</span>
        <span className="flex items-center gap-1">
          <button type="button" aria-label={`Back ${skip} seconds`} disabled={failed} onClick={() => seek(at - skip)} className={small}><RotateCcw aria-hidden className="size-4" /></button>
          <button type="button" aria-label={`Speed ${speed} times`} disabled={failed} onClick={() => setSpeed(speeds[(speeds.indexOf(speed) + 1) % speeds.length])} className={cn(small, "w-12 text-xs font-semibold")}>{speed}x</button>
          <button type="button" aria-label={`Forward ${skip} seconds`} disabled={failed} onClick={() => seek(at + skip)} className={small}><RotateCw aria-hidden className="size-4" /></button>
        </span>
        <span className="text-right">{clock(length)}</span>
      </div>
    </div>
  )
}
