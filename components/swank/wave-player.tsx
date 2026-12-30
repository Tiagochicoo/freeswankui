import * as React from "react"
import { Pause, Play } from "lucide-react"

import { cn } from "@/lib/utils"

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`
const flat = Array.from({ length: 56 }, () => 0.15)

/** An audio player with a waveform you can click, drag or move with the arrow keys. */
export function WavePlayer({ src, title, by, peaks, className, ...props }: Omit<React.ComponentProps<"div">, "children" | "title"> & { src: string; title: string; by?: string; peaks?: number[] }) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const [read, setRead] = React.useState<number[] | null>(null)
  const [{ at, length, playing }, setState] = React.useState({ at: 0, length: 0, playing: false })
  React.useEffect(() => {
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
  const bars = peaks ?? read ?? flat
  const done = length ? at / length : 0
  return (
    <div className={cn("flex w-full max-w-md items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-border", className)} {...props}>
      <audio ref={audio} src={src} preload="metadata" onLoadedMetadata={update} onPlay={update} onPause={update} onEnded={update} onSeeked={update} />
      <button
        type="button"
        aria-label={playing ? `Pause ${title}` : `Play ${title}`}
        onClick={() => (audio.current!.paused ? audio.current!.play().catch(() => {}) : audio.current!.pause())}
        className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform outline-none active:scale-95 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
      >
        {playing ? <Pause aria-hidden className="size-4 fill-current" /> : <Play aria-hidden className="ml-0.5 size-4 fill-current" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3 text-sm">
          <p className="truncate"><b className="font-medium">{title}</b>{by && <span className="text-muted-foreground"> · {by}</span>}</p>
          <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{clock(at)} / {clock(length)}</span>
        </div>
        <div className="relative mt-2 flex h-9 items-center gap-[2px] rounded has-focus-visible:ring-2 has-focus-visible:ring-ring">
          {bars.map((bar, i) => <span key={i} aria-hidden className={cn("min-w-px flex-1 rounded-full transition-[height,background-color] duration-300", (i + 0.5) / bars.length <= done ? "bg-foreground" : "bg-muted-foreground/30")} style={{ height: `${bar * 100}%` }} />)}
          <input
            type="range"
            aria-label={`Position in ${title}`}
            aria-valuetext={`${clock(at)} of ${clock(length)}`}
            min={0}
            max={length || 1}
            step={0.1}
            value={at}
            onChange={(event) => {
              audio.current!.currentTime = Number(event.target.value)
              setState((now) => ({ ...now, at: Number(event.target.value) }))
            }}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
        </div>
      </div>
    </div>
  )
}
