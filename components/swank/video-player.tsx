"use client"

import * as React from "react"
import {
  
  
  
  
  Captions,
  
  Maximize,
  Minimize,
  Pause,
  PictureInPicture2,
  Play,
  
  Volume2,
  VolumeX,
} from "lucide-react"


import { Spinner } from "@/components/swank/spinner"
import { cn } from "@/lib/utils"

export type VideoChapter = { title: string; /** Seconds from the start. */ start: number }

export type VideoPlayerProps = {
  title: string
  /** One address, or several formats in the order to try them. */
  src: string | { src: string; type: string }[]
  poster?: string
  /** WebVTT files. The first one is used when captions are turned on. */
  captions?: { src: string; label: string; language: string }[]
  chapters?: VideoChapter[]
  className?: string
}

const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2]
const clock = (seconds: number) => {
  const whole = Math.max(0, Math.floor(seconds || 0))
  const parts = [Math.floor(whole / 3600), Math.floor(whole / 60) % 60, whole % 60]
  return (parts[0] ? parts : parts.slice(1)).map((part, i) => (i ? String(part).padStart(2, "0") : part)).join(":")
}

export function VideoPlayer({ title, src, poster, captions = [], chapters = [], className }: VideoPlayerProps) {
  const id = React.useId()
  const frame = React.useRef<HTMLDivElement>(null)
  const video = React.useRef<HTMLVideoElement>(null)
  const bar = React.useRef<HTMLDivElement>(null)
  const idle = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const [playing, setPlaying] = React.useState(false)
  const [started, setStarted] = React.useState(false)
  const [waiting, setWaiting] = React.useState(false)
  const [failed, setFailed] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const [length, setLength] = React.useState(0)
  const [loaded, setLoaded] = React.useState(0)
  const [volume, setVolume] = React.useState(1)
  const [muted, setMuted] = React.useState(false)
  const [speed, setSpeed] = React.useState(1)
  const [cc, setCc] = React.useState(false)
  const [words, setWords] = React.useState<string[]>([])
  const [full, setFull] = React.useState(false)
  const [shown, setShown] = React.useState(true)
  const [aim, setAim] = React.useState<number | null>(null)
  const sources = typeof src === "string" ? [{ src, type: undefined }] : src
  const parts = chapters.length ? chapters : [{ title: "", start: 0 }]
  const chapterAt = (at: number) => chapters.findLast((chapter) => chapter.start <= at)?.title

  React.useEffect(() => {
    // The file can be ready before React listens, for example on a server-rendered page.
    if (video.current?.readyState) setLength(video.current.duration)
    const change = () => setFull(document.fullscreenElement === frame.current)
    document.addEventListener("fullscreenchange", change)
    return () => {
      document.removeEventListener("fullscreenchange", change)
      clearTimeout(idle.current)
    }
  }, [])

  React.useEffect(() => {
    const track = video.current?.textTracks[0]
    if (!track) return
    // Hidden means the browser reads the cues but leaves the drawing to us.
    track.mode = cc ? "hidden" : "disabled"
    if (!cc) return setWords([])
    const read = () => setWords([...(track.activeCues ?? [])].map((cue) => (cue as VTTCue).text.replace(/<[^>]*>/g, "")))
    read()
    track.addEventListener("cuechange", read)
    return () => track.removeEventListener("cuechange", read)
  }, [cc])

  const wake = () => {
    setShown(true)
    clearTimeout(idle.current)
    idle.current = setTimeout(() => setShown(false), 2600)
  }
  const toggle = () => {
    const node = video.current
    if (!node) return
    if (node.paused) node.play().catch(() => {})
    else node.pause()
  }
  const start = () => {
    toggle()
    // This button goes away, so keep the keys working from the frame.
    frame.current?.focus({ preventScroll: true })
  }
  const seek = (to: number) => {
    if (!video.current || !length) return
    video.current.currentTime = Math.min(length, Math.max(0, to))
    setTime(video.current.currentTime)
  }
  const loud = (to: number) => {
    if (!video.current) return
    video.current.volume = Math.min(1, Math.max(0, to))
    video.current.muted = to <= 0
  }
  const enlarge = () => {
    if (document.fullscreenElement) return void document.exitFullscreen()
    // iPhones only let the video itself go full screen.
    if (frame.current?.requestFullscreen) return void frame.current.requestFullscreen()
    ;(video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.()
  }
  const timeAt = (x: number) => {
    const box = bar.current!.getBoundingClientRect()
    return Math.min(1, Math.max(0, (x - box.left) / box.width)) * length
  }
  const keys: Record<string, () => void> = {
    " ": toggle,
    k: toggle,
    ArrowLeft: () => seek(time - 5),
    ArrowRight: () => seek(time + 5),
    j: () => seek(time - 10),
    l: () => seek(time + 10),
    ArrowUp: () => loud(volume + 0.1),
    ArrowDown: () => loud(volume - 0.1),
    Home: () => seek(0),
    End: () => seek(length),
    m: () => video.current && (video.current.muted = !video.current.muted),
    c: () => captions.length && setCc(!cc),
    f: enlarge,
  }
  const visible = shown || !playing || aim !== null
  const control =
    "relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-white/90 outline-none transition-colors hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white [&_svg]:size-4.5"
  const quiet = muted || volume === 0

  return (
    <div
      ref={frame}
      tabIndex={-1}
      role="group"
      aria-label={`Video: ${title}`}
      onPointerMove={wake}
      onFocus={wake}
      onPointerLeave={() => playing && setShown(false)}
      onKeyDown={(event) => {
        const inside = event.target as HTMLElement
        const act = keys[event.key.length === 1 ? event.key.toLowerCase() : event.key]
        // Buttons keep Space for themselves, and the volume slider keeps its arrows.
        if (
          !act ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          (event.key === " " && inside.closest("button")) ||
          (inside.matches("input") && event.key.startsWith("Arrow"))
        )
          return
        event.preventDefault()
        wake()
        act()
      }}
      className={cn(
        "group relative isolate aspect-video w-full overflow-hidden rounded-2xl bg-black text-[13px] text-white outline-none shadow-[0_2px_4px_rgb(0_0_0/0.08),0_20px_48px_-16px_rgb(0_0_0/0.35)] select-none",
        full && "rounded-none",
        !visible && "cursor-none",
        className
      )}
    >
      <video
        ref={video}
        poster={poster}
        playsInline
        preload="metadata"
        crossOrigin="anonymous"
        onClick={(event) => {
          // On touch the first tap only brings the controls back.
          if ((event.nativeEvent as PointerEvent).pointerType === "touch" && playing) return
          toggle()
        }}
        onDoubleClick={enlarge}
        onPlay={() => {
          setPlaying(true)
          setStarted(true)
          wake()
        }}
        onPause={() => setPlaying(false)}
        onWaiting={() => setWaiting(true)}
        onPlaying={() => setWaiting(false)}
        onCanPlay={() => setWaiting(false)}
        onError={() => setFailed(true)}
        onLoadedMetadata={(event) => setLength(event.currentTarget.duration || 0)}
        onDurationChange={(event) => setLength(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => {
          setTime(event.currentTarget.currentTime)
          setLength(event.currentTarget.duration || 0)
        }}
        onProgress={(event) => {
          const { buffered } = event.currentTarget
          setLoaded(buffered.length ? buffered.end(buffered.length - 1) : 0)
        }}
        onVolumeChange={(event) => {
          setVolume(event.currentTarget.volume)
          setMuted(event.currentTarget.muted)
        }}
        onRateChange={(event) => setSpeed(event.currentTarget.playbackRate)}
        className="absolute inset-0 size-full object-contain"
      >
        {sources.map((one) => (
          <source key={one.src} src={one.src} type={one.type} onError={() => one === sources.at(-1) && setFailed(true)} />
        ))}
        {captions.map((one) => (
          <track key={one.src} kind="captions" src={one.src} label={one.label} srcLang={one.language} />
        ))}
      </video>

      {failed && (
        <p role="alert" className="absolute inset-0 z-10 flex items-center justify-center bg-black/70 px-6 text-center">
          This video can't be played here.
        </p>
      )}
      {!started && !failed && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play ${title}`}
          className="group/play absolute inset-0 flex cursor-pointer items-center justify-center bg-black/10 outline-none"
        >
          <span className="flex size-16 items-center justify-center rounded-full bg-white/22 shadow-[0_8px_32px_rgb(0_0_0/0.3)] ring-1 ring-white/40 backdrop-blur-xl transition-[scale,background-color] duration-300 ease-out group-hover/play:scale-108 group-hover/play:bg-white/30 group-focus-visible/play:ring-2 group-focus-visible/play:ring-white motion-reduce:transition-none">
            <Play aria-hidden className="ml-1 size-6 fill-current" />
          </span>
        </button>
      )}
      {waiting && playing && <Spinner className="absolute inset-0 m-auto size-8" />}

      {words.length > 0 && (
        <p
          className={cn(
            "pointer-events-none absolute inset-x-4 bottom-4 text-center transition-[translate] duration-250 motion-reduce:transition-none",
            visible && (aim === null ? "-translate-y-16" : "-translate-y-22")
          )}
        >
          <span className="inline-block rounded-md bg-black/75 px-2.5 py-1 text-sm leading-6 whitespace-pre-line sm:text-base">
            {words.join("\n")}
          </span>
        </p>
      )}

      <div
        className={cn(
          "absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 via-black/40 to-transparent px-3 pt-14 pb-2 transition-opacity duration-300",
          !visible && "pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100"
        )}
      >
        <div
          ref={bar}
          role="slider"
          tabIndex={0}
          aria-label="Position"
          aria-valuemin={0}
          aria-valuemax={Math.round(length)}
          aria-valuenow={Math.round(time)}
          aria-valuetext={`${clock(time)} of ${clock(length)}${chapterAt(time) ? `, ${chapterAt(time)}` : ""}`}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            seek(timeAt(event.clientX))
          }}
          onPointerMove={(event) => {
            const at = timeAt(event.clientX)
            setAim(at)
            if (event.currentTarget.hasPointerCapture(event.pointerId)) seek(at)
          }}
          onPointerLeave={() => setAim(null)}
          onPointerUp={(event) => event.pointerType === "touch" && setAim(null)}
          className="group/bar relative flex h-5 cursor-pointer touch-none items-center gap-0.5 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {parts.map((part, i) => {
            const end = parts[i + 1]?.start ?? length
            const span = Math.max(0.001, end - part.start)
            const fill = (to: number) => `${Math.min(1, Math.max(0, (to - part.start) / span)) * 100}%`
            return (
              <span
                key={part.start}
                className="relative h-1 overflow-hidden rounded-full bg-white/25 transition-[height] duration-150 group-hover/bar:h-1.5"
                style={{ flexGrow: length ? span : 1, flexBasis: 0 }}
              >
                <span className="absolute inset-y-0 left-0 bg-white/30" style={{ width: fill(loaded) }} />
                <span className="absolute inset-y-0 left-0 bg-white" style={{ width: fill(time) }} />
              </span>
            )
          })}
          <span
            aria-hidden
            className="pointer-events-none absolute size-3 -translate-x-1/2 scale-0 rounded-full bg-white shadow transition-[scale] duration-150 group-hover/bar:scale-100 group-focus-visible/bar:scale-100"
            style={{ left: `${length ? (time / length) * 100 : 0}%` }}
          />
          {aim !== null && length > 0 && (
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-full mb-1 rounded-md bg-black/80 px-2 py-1 text-xs whitespace-nowrap tabular-nums"
              style={{ left: `clamp(3.5rem, ${(aim / length) * 100}%, 100% - 3.5rem)`, translate: "-50% 0" }}
            >
              {chapterAt(aim) && <span className="mr-1.5 font-medium">{chapterAt(aim)}</span>}
              <span className="text-white/75">{clock(aim)}</span>
            </span>
          )}
        </div>
        <div className="flex items-center gap-0.5">
          <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={toggle} className={control}>
            {playing ? <Pause className="fill-current" /> : <Play className="fill-current" />}
          </button>
          <span className="group/volume flex items-center">
            <button type="button" aria-label={quiet ? "Sound on" : "Sound off"} onClick={keys.m} className={control}>
              {quiet ? <VolumeX /> : <Volume2 />}
            </button>
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.05}
              value={quiet ? 0 : volume}
              onChange={(event) => loud(Number(event.target.value))}
              className="h-1 w-0 cursor-pointer rounded-full opacity-0 accent-white outline-none transition-[width,opacity,margin] duration-200 group-focus-within/volume:mr-2 group-focus-within/volume:w-16 group-focus-within/volume:opacity-100 group-hover/volume:mr-2 group-hover/volume:w-16 group-hover/volume:opacity-100 pointer-coarse:hidden"
            />
          </span>
          <span className="ml-1 text-xs whitespace-nowrap tabular-nums">
            {clock(time)} <span className="text-white/60">/ {clock(length)}</span>
          </span>
          <span className="ml-3 min-w-0 flex-1 truncate text-xs text-white/75 max-sm:invisible">{chapterAt(time)}</span>
          {captions.length > 0 && (
            <button
              type="button"
              aria-label="Captions"
              aria-pressed={cc}
              onClick={() => setCc(!cc)}
              className={cn(
                control,
                "after:absolute after:bottom-1 after:h-0.5 after:w-0 after:rounded-full after:bg-white after:transition-[width] aria-pressed:after:w-4"
              )}
            >
              <Captions />
            </button>
          )}
          <button
            type="button"
            aria-label={`Speed: ${speed}×. Press to change.`}
            onClick={() => video.current && (video.current.playbackRate = speeds[(speeds.indexOf(speed) + 1) % speeds.length])}
            className={cn(control, "w-auto min-w-9 px-2 text-xs font-medium tabular-nums")}
          >
            {speed}×
          </button>
          <button
            type="button"
            aria-label="Picture in picture"
            onClick={() =>
              (document.pictureInPictureElement ? document.exitPictureInPicture() : video.current?.requestPictureInPicture?.())?.catch(() => {})
            }
            className={cn(control, "max-sm:hidden")}
          >
            <PictureInPicture2 />
          </button>
          <button
            type="button"
            aria-label={full ? "Leave full screen" : "Full screen"}
            aria-describedby={`${id}-keys`}
            onClick={enlarge}
            className={control}
          >
            {full ? <Minimize /> : <Maximize />}
          </button>
          <span id={`${id}-keys`} className="sr-only">
            Keys: K plays, J and L skip ten seconds, M mutes, C turns captions on, F fills the screen.
          </span>
        </div>
      </div>
    </div>
  )
}
