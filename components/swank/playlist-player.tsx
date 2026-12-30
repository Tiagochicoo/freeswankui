"use client"

import * as React from "react"
import { Pause, Play, Repeat, Repeat1, Shuffle, SkipBack, SkipForward, Volume1, Volume2 } from "lucide-react"

import { cn } from "@/lib/utils"

export type PlaylistTrack = {
  id: string
  src: string
  title: string
  by?: string
  /** Seconds, for the list. The player reads the real length when a track loads. */
  length?: number
}

export type PlaylistPlayerProps = {
  title: string
  by?: string
  /** The artwork, any element that fills its box. */
  cover: React.ReactNode
  tracks: PlaylistTrack[]
  onTrackChange?: (track: PlaylistTrack) => void
  className?: string
}

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

export function PlaylistPlayer({ title, by, cover, tracks, onTrackChange, className }: PlaylistPlayerProps) {
  const audio = React.useRef<HTMLAudioElement>(null)
  const wanted = React.useRef(false)
  const [at, setAt] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [length, setLength] = React.useState(0)
  const [volume, setVolume] = React.useState(1)
  const [again, setAgain] = React.useState<"off" | "all" | "one">("off")
  const [mixed, setMixed] = React.useState(false)
  const [order, setOrder] = React.useState<number[]>([])
  const [failed, setFailed] = React.useState(false)
  const track = tracks[at]
  const line = mixed && order.length === tracks.length ? order : tracks.map((_, i) => i)

  const go = (to: number, play = true) => {
    wanted.current = play
    setFailed(false)
    if (to === at) {
      audio.current!.currentTime = 0
      if (play) audio.current!.play().catch(() => {})
      return
    }
    setAt(to)
    setTime(0)
    onTrackChange?.(tracks[to])
  }
  const next = (byItself = false) => {
    const place = line.indexOf(at)
    if (place < line.length - 1) go(line[place + 1])
    else go(line[0], !byItself || again === "all")
  }
  const back = () => {
    // A few seconds in, the first press goes to the start of the track.
    if (audio.current!.currentTime > 3 || line.indexOf(at) === 0) seek(0)
    else go(line[line.indexOf(at) - 1])
  }
  const seek = (to: number) => {
    audio.current!.currentTime = to
    setTime(to)
  }
  const toggle = () => {
    wanted.current = audio.current!.paused
    if (audio.current!.paused) audio.current!.play().catch(() => {})
    else audio.current!.pause()
  }

  const first = React.useRef(true)
  React.useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (wanted.current) audio.current?.play().catch(() => {})
  }, [track?.src])
  const actions = React.useRef({ next, back })
  actions.current = { next, back }
  React.useEffect(() => {
    if (!playing || !("mediaSession" in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.by ?? by, album: title })
    navigator.mediaSession.setActionHandler("nexttrack", () => actions.current.next())
    navigator.mediaSession.setActionHandler("previoustrack", () => actions.current.back())
    return () => {
      navigator.mediaSession.setActionHandler("nexttrack", null)
      navigator.mediaSession.setActionHandler("previoustrack", null)
    }
  }, [playing, track, title, by])

  const small =
    "relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-foreground/6 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring aria-pressed:text-foreground aria-pressed:after:absolute aria-pressed:after:bottom-1 aria-pressed:after:size-1 aria-pressed:after:rounded-full aria-pressed:after:bg-current [&_svg]:size-4"
  const bar =
    "h-4 min-w-0 cursor-pointer appearance-none bg-transparent outline-none [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-foreground [&::-moz-range-track]:h-1 [&::-moz-range-track]:rounded-full [&::-moz-range-track]:bg-(image:--fill) [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-(image:--fill) [&::-webkit-slider-thumb]:-mt-1 [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground focus-visible:[&::-webkit-slider-thumb]:ring-4 focus-visible:[&::-webkit-slider-thumb]:ring-ring/50"
  const fill = (share: number) =>
    ({
      "--fill": `linear-gradient(to right, var(--foreground) ${share * 100}%, color-mix(in oklab, var(--foreground) 14%, transparent) ${share * 100}%)`,
    }) as React.CSSProperties
  if (!track) return null
  return (
    <section
      aria-label={title}
      className={cn(
        "w-full max-w-sm overflow-hidden rounded-3xl bg-card text-[13px] shadow-[0_1px_2px_rgb(0_0_0/0.06),0_20px_40px_-20px_rgb(0_0_0/0.25)] ring-1 ring-border/70 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)]",
        className
      )}
    >
      <audio
        ref={audio}
        src={track.src}
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onLoadedMetadata={(event) => setLength(event.currentTarget.duration || 0)}
        onDurationChange={(event) => setLength(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onVolumeChange={(event) => setVolume(event.currentTarget.muted ? 0 : event.currentTarget.volume)}
        onError={() => {
          setFailed(true)
          setPlaying(false)
        }}
        onEnded={() => (again === "one" ? go(at) : next(true))}
      />
      <div className="flex items-center gap-4 p-4 pb-3">
        <div
          className={cn(
            "size-22 shrink-0 overflow-hidden rounded-2xl shadow-[0_1px_2px_rgb(0_0_0/0.2),0_10px_20px_-8px_rgb(0_0_0/0.4)] transition-[scale] duration-500 ease-[cubic-bezier(0.2,1.3,0.4,1)] motion-reduce:transition-none",
            !playing && "scale-94"
          )}
        >
          {cover}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-muted-foreground">{title}</p>
          <h3
            key={track.id}
            className="mt-0.5 truncate text-lg leading-tight font-semibold tracking-[-0.02em] transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none"
          >
            {track.title}
          </h3>
          <p className="truncate text-muted-foreground">{track.by ?? by}</p>
        </div>
      </div>
      <div className="px-4">
        <input
          type="range"
          aria-label="Position"
          aria-valuetext={`${minutes(time)} of ${minutes(length)}`}
          min={0}
          max={length || 1}
          step={0.1}
          value={Math.min(time, length || 1)}
          disabled={failed}
          onChange={(event) => seek(Number(event.target.value))}
          className={cn(bar, "block w-full")}
          style={fill(length ? time / length : 0)}
        />
        <div className="flex justify-between text-[11px] text-muted-foreground tabular-nums">
          <span>{failed ? <span role="alert">This track can't be played.</span> : minutes(time)}</span>
          <span>-{minutes(Math.max(0, length - time))}</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <button
            type="button"
            aria-label="Shuffle"
            aria-pressed={mixed}
            onClick={() => {
              const rest = tracks.map((_, i) => i).filter((i) => i !== at)
              for (let i = rest.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1))
                ;[rest[i], rest[j]] = [rest[j], rest[i]]
              }
              setOrder([at, ...rest])
              setMixed(!mixed)
            }}
            className={small}
          >
            <Shuffle />
          </button>
          <button type="button" aria-label="Previous" onClick={back} className={cn(small, "text-foreground [&_svg]:size-5")}>
            <SkipBack className="fill-current" />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={toggle}
            className="flex size-13 cursor-pointer items-center justify-center rounded-full bg-primary bg-linear-to-b from-white/15 to-white/0 text-primary-foreground shadow-[0_8px_16px_-6px_rgb(0_0_0/0.45)] inset-shadow-[0_1px_0_rgb(255_255_255/0.2)] outline-none transition-[scale] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-94 motion-reduce:transition-none dark:from-white/70 [&_svg]:size-5"
          >
            {playing ? <Pause className="fill-current" /> : <Play className="ml-0.5 fill-current" />}
          </button>
          <button type="button" aria-label="Next" onClick={() => next()} className={cn(small, "text-foreground [&_svg]:size-5")}>
            <SkipForward className="fill-current" />
          </button>
          <button
            type="button"
            aria-label={{ off: "Repeat is off", all: "Repeats the list", one: "Repeats this track" }[again]}
            aria-pressed={again !== "off"}
            onClick={() => setAgain(again === "off" ? "all" : again === "all" ? "one" : "off")}
            className={small}
          >
            {again === "one" ? <Repeat1 /> : <Repeat />}
          </button>
        </div>
        {/* Phones have their own volume keys, and iPhones ignore this control. */}
        <div className="mt-2 flex items-center gap-2 px-1 text-muted-foreground pointer-coarse:hidden">
          <Volume1 aria-hidden className="size-3.5" />
          <input
            type="range"
            aria-label="Volume"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(event) => {
              audio.current!.muted = false
              audio.current!.volume = Number(event.target.value)
            }}
            className={cn(bar, "flex-1")}
            style={fill(volume)}
          />
          <Volume2 aria-hidden className="size-3.5" />
        </div>
      </div>
      <ol aria-label="Tracks" className="mt-3 max-h-60 overflow-y-auto border-t border-foreground/8 p-1.5">
        {tracks.map((one, i) => {
          const current = i === at
          return (
            <li key={one.id}>
              <button
                type="button"
                aria-current={current || undefined}
                aria-label={`${current && playing ? "Pause" : "Play"} ${one.title}`}
                onClick={() => (current ? toggle() : go(i))}
                className={cn(
                  "group/track flex h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-2.5 text-left outline-none transition-colors hover:bg-foreground/4 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  current && "bg-foreground/5"
                )}
              >
                <span aria-hidden className="flex w-4 justify-center text-xs text-muted-foreground tabular-nums">
                  {current ? (
                    <span className="flex h-3 items-end gap-[2px] text-foreground">
                      {[0.9, 0.6, 1].map((tall, bar) => (
                        <span
                          key={bar}
                          className={cn(
                            "w-[3px] origin-bottom rounded-full bg-current",
                            playing && "animate-[track-bars_900ms_ease-in-out_infinite_alternate] motion-reduce:animate-none"
                          )}
                          style={{ height: `${tall * 100}%`, scale: playing ? undefined : "1 0.35", animationDelay: `${bar * -370}ms` }}
                        />
                      ))}
                    </span>
                  ) : (
                    i + 1
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate", current && "font-medium")}>{one.title}</span>
                  {one.by && <span className="block truncate text-xs text-muted-foreground">{one.by}</span>}
                </span>
                {one.length !== undefined && <span className="text-xs text-muted-foreground tabular-nums">{minutes(one.length)}</span>}
              </button>
            </li>
          )
        })}
      </ol>
      <style>{`@keyframes track-bars { from { scale: 1 0.25 } to { scale: 1 1 } }`}</style>
    </section>
  )
}
