"use client"

import * as React from "react"
import { Pause, Play, RotateCcw, Scissors, Trash2, Undo2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type VideoPart = {
  id: string
  /** In seconds. */
  start: number
  /** In seconds. */
  end: number
}

export type VideoTrimmerProps = {
    /** The address of the video file. */
  src: string
  /** Shown until the video has loaded. */
  poster?: string
  /** What the video shows, for screen readers. */
  label: string
  /** The parts to keep, in order. Leave it out to keep everything. */
  value?: VideoPart[]
  onValueChange: (value: VideoPart[]) => void
  className?: string
}

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${((Math.floor(seconds * 10) / 10) % 60).toFixed(1).padStart(4, "0")}`
const least = 0.3

/** Draws small frames of the video next to each other. */
function useFilmstrip(src: string, width: number, height: number, length: number) {
  const canvas = React.useRef<HTMLCanvasElement>(null)
  React.useEffect(() => {
    const pen = canvas.current?.getContext("2d")
    if (!pen || !width || !length) return
    const video = document.createElement("video")
    video.muted = true
    video.playsInline = true
    video.preload = "auto"
    video.src = src
    let i = 0
    let count = 0
    let wide = 0
    const seek = () => (video.currentTime = Math.min(length - 0.05, ((i + 0.5) / count) * length))
    const draw = () => {
      pen.drawImage(video, i * wide, 0, wide + 1, height)
      if (++i < count) seek()
    }
    const ready = () => {
      count = Math.max(1, Math.round(width / ((height * video.videoWidth) / video.videoHeight)))
      wide = width / count
      seek()
    }
    video.addEventListener("loadeddata", ready, { once: true })
    video.addEventListener("seeked", draw)
    return () => {
      video.removeEventListener("loadeddata", ready)
      video.removeEventListener("seeked", draw)
      video.removeAttribute("src")
      video.load()
    }
  }, [src, width, height, length])
  return canvas
}

export function VideoTrimmer({ src, poster, label, value, onValueChange, className }: VideoTrimmerProps) {
  const [box, width] = useWidth<HTMLDivElement>()
  const video = React.useRef<HTMLVideoElement>(null)
  const [length, setLength] = React.useState(0)
  const [now, setNow] = React.useState(0)
  const [playing, setPlaying] = React.useState(false)
  const [sliding, setSliding] = React.useState<string>()
  const height = 56
  const strip = useFilmstrip(src, width, height, length)
  const parts = value ?? (length ? [{ id: "all", start: 0, end: length }] : [])
    React.useEffect(() => {
    // The browser may know the length before this component listens for it.
    if (video.current?.readyState) setLength(video.current.duration)
  }, [src])
  const current = React.useRef(parts)

  React.useEffect(() => {
    current.current = parts
  })
  const kept = parts.reduce((sum, part) => sum + part.end - part.start, 0)
  const here = parts.findIndex((part) => now >= part.start - 0.001 && now <= part.end + 0.001)
  const part = parts[here] as VideoPart | undefined
  const canSplit = part && now - part.start >= least && part.end - now >= least
  /** Everything between the parts that are kept. */
  const gaps = [0, ...parts.map((one) => one.end)]
    .map((start, i) => ({ start, end: parts[i]?.start ?? length }))
    .filter((gap) => gap.end - gap.start > 0.01)
  const place = (seconds: number) => `${(seconds / (length || 1)) * 100}%`
  const go = (seconds: number) => {
    const next = Math.max(0, Math.min(length, seconds))
    if (video.current) video.current.currentTime = next
    setNow(next)
  }
  React.useEffect(() => {
    if (!playing) return
    let frame = 0
    const loop = () => {
      const player = video.current!
      const at = player.currentTime
      const inside = current.current.some((one) => at >= one.start - 0.05 && at < one.end - 0.02)
      if (!inside && !player.seeking) {
        // Jumps over what was taken out.
        const next = current.current.find((one) => one.start >= at - 0.05)
        if (next) player.currentTime = next.start + 0.001
        else player.pause()
      }
      setNow(at)
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [playing])
  const toggle = () => {
    const player = video.current!
    if (playing) return player.pause()
    const last = parts.at(-1)
    if (last && now >= last.end - 0.05) go(parts[0].start)
    player.play().catch(() => {})
  }
  const split = () =>
    part &&
    canSplit &&
    onValueChange(
      parts.flatMap((one) =>
        one === part
          ? [
              { ...one, end: now },
              { id: crypto.randomUUID(), start: now, end: one.end },
            ]
          : [one]
      )
    )
  const cut = () => part && parts.length > 1 && onValueChange(parts.filter((one) => one !== part))
  const back = () => {
    const gap = gaps.find((one) => now >= one.start && now <= one.end)
    if (gap) onValueChange([...parts, { id: crypto.randomUUID(), ...gap }].sort((a, b) => a.start - b.start))
  }
  /** Moves one end of a part, up to its neighbor. */
  const trim = (i: number, edge: "start" | "end", to: number) => {
    const [before, one, after] = [parts[i - 1], parts[i], parts[i + 1]]
    const next =
      edge === "start" ? Math.max(before?.end ?? 0, Math.min(one.end - least, to)) : Math.min(after?.start ?? length, Math.max(one.start + least, to))
    onValueChange(parts.map((other, at) => (at === i ? { ...one, [edge]: next } : other)))
    go(next)
  }
  const at = (event: React.PointerEvent) => {
    const area = box.current!.getBoundingClientRect()
    return ((event.clientX - area.left) / area.width) * length
  }
  return (
    <div
      className={cn("w-full text-[13px]", className)}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLButtonElement || event.metaKey || event.ctrlKey) return
        if (event.key === " ") toggle()
        else if (event.key === "s") split()
        else if (event.key === "Delete" || event.key === "Backspace") cut()
        else return
        event.preventDefault()
      }}
    >
      <div className="relative overflow-hidden rounded-xl bg-black">
        <video
          ref={video}
          src={src}
          poster={poster}
          aria-label={label}
          playsInline
          preload="auto"
          onLoadedMetadata={(event) => setLength(event.currentTarget.duration)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onClick={toggle}
          className={cn("aspect-video w-full cursor-pointer object-cover transition-opacity", !part && length > 0 && !playing && "opacity-35")}
        />
        {!part && length > 0 && !playing && (
          <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-white">
            This part is taken out
          </p>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <SwankButton variant="primary" size="icon" aria-label={playing ? "Pause" : "Play what is left"} onClick={toggle}>
          {playing ? <Pause /> : <Play />}
        </SwankButton>
        <p className="ml-1.5 w-12 font-medium tabular-nums">{time(now)}</p>
        <SwankButton size="sm" disabled={!canSplit} onClick={split}>
          <Scissors /> Split
        </SwankButton>
        {part || !length ? (
          <SwankButton size="sm" disabled={parts.length < 2} onClick={cut}>
            <Trash2 /> Take out
          </SwankButton>
        ) : (
          <SwankButton size="sm" onClick={back}>
            <Undo2 /> Bring back
          </SwankButton>
        )}
        <IconButton
          small
          label="Start over"
          disabled={gaps.length === 0 && parts.length < 2}
          onClick={() => onValueChange([{ id: "all", start: 0, end: length }])}
        >
          <RotateCcw />
        </IconButton>
        <p className="ml-auto text-muted-foreground tabular-nums">
          <span className="font-semibold text-foreground">{time(kept)}</span> of {time(length)}
        </p>
      </div>
      <div className="mt-5 px-3 pb-1">
        <div
          ref={box}
          role="slider"
          tabIndex={0}
          aria-label="Place in the video"
          aria-valuemin={0}
          aria-valuemax={length}
          aria-valuenow={now}
          aria-valuetext={`${time(now)}${part ? "" : ", taken out"}`}
          onKeyDown={(event) => {
            const by = { ArrowLeft: -0.1, ArrowRight: 0.1, PageDown: -1, PageUp: 1, Home: -length, End: length }[event.key]
            if (!by || event.target !== event.currentTarget) return
            event.preventDefault()
            go(now + by * (event.shiftKey ? 5 : 1))
          }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            video.current?.pause()
            setSliding("place")
            go(at(event))
          }}
          onPointerMove={(event) => sliding === "place" && go(at(event))}
          onPointerUp={() => setSliding(undefined)}
          onPointerCancel={() => setSliding(undefined)}
          className="relative cursor-pointer touch-none rounded-md outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-ring"
          style={{ height }}
        >
          <canvas
            ref={strip}
            width={Math.max(1, Math.round(width))}
            height={height}
            aria-hidden
            className="absolute inset-0 size-full rounded-md bg-muted"
          />
          {gaps.map((gap) => (
            <div
              key={gap.start}
              aria-hidden
              className="absolute inset-y-0 bg-background/80 bg-[repeating-linear-gradient(-45deg,transparent_0_5px,color-mix(in_oklab,var(--foreground)_12%,transparent)_5px_6px)] backdrop-grayscale"
              style={{ left: place(gap.start), width: place(gap.end - gap.start) }}
            />
          ))}
          {parts.map((one, i) => (
            <div
              key={one.id}
              className={cn(
                "pointer-events-none absolute -inset-y-0.5 rounded-lg border-y-3 transition-colors",
                i === here ? "border-brand-500" : "border-foreground/45"
              )}
              style={{ left: place(one.start), width: place(one.end - one.start) }}
            >
              {(["start", "end"] as const).map((edge) => {
                const id = `${one.id}-${edge}`
                // Where two parts touch, both handles stay inside their own part.
                const touches = edge === "start" ? parts[i - 1]?.end === one.start : parts[i + 1]?.start === one.end
                return (
                  <div
                    key={edge}
                    role="slider"
                    tabIndex={0}
                    aria-label={`${edge === "start" ? "Start" : "End"} of part ${i + 1}`}
                    aria-valuemin={0}
                    aria-valuemax={length}
                    aria-valuenow={one[edge]}
                    aria-valuetext={time(one[edge])}
                    onKeyDown={(event) => {
                      const by = { ArrowLeft: -0.1, ArrowRight: 0.1 }[event.key]
                      if (!by) return
                      event.preventDefault()
                      event.stopPropagation()
                      trim(i, edge, one[edge] + by)
                    }}
                    onPointerDown={(event) => {
                      event.stopPropagation()
                      event.currentTarget.setPointerCapture(event.pointerId)
                      video.current?.pause()
                      setSliding(id)
                    }}
                    onPointerMove={(event) => {
                      event.stopPropagation()
                      if (sliding === id) trim(i, edge, at(event))
                    }}
                    onPointerUp={(event) => {
                      event.stopPropagation()
                      setSliding(undefined)
                    }}
                    onPointerCancel={() => setSliding(undefined)}
                    className={cn(
                      "pointer-events-auto absolute -inset-y-[3px] flex cursor-ew-resize touch-none items-center justify-center text-white outline-none before:absolute before:-inset-x-1.5 before:inset-y-0 after:h-4 after:w-0.5 after:rounded-full after:bg-current focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      touches ? "w-2" : "w-3",
                      edge === "start" ? cn("rounded-l-lg", touches ? "left-px" : "-left-3") : cn("rounded-r-lg", touches ? "right-px" : "-right-3"),
                      i === here ? "bg-brand-500" : "bg-neutral-500"
                    )}
                  />
                )
              })}
            </div>
          ))}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-y-2 z-10 w-0.5 -translate-x-1/2 rounded-full bg-foreground shadow-[0_0_0_1.5px_var(--background)]"
            style={{ left: place(now) }}
          >
            <span className="absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-foreground shadow-[0_0_0_1.5px_var(--background)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
