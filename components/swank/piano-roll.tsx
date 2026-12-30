"use client"

import * as React from "react"
import { Pause, Play, SkipBack, Trash2 } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { IconButton } from "@/components/swank/icon-button"
import { SegmentedControl } from "@/components/swank/segmented-control"
import { Slider } from "@/components/swank/slider"
import { useWidth } from "@/components/swank/time-lanes"
import { cn } from "@/lib/utils"

export type RollNote = {
  id: string
  /** The key as a MIDI number, where 60 is middle C. */
  key: number
  /** In sixteenths, counted from 0. */
  start: number
  /** In sixteenths. */
  length: number
}

export type PianoRollProps = {
    /** The notes, in any order. */
  value: RollNote[]

  onValueChange: (  /** The notes, in any order. */
  value: RollNote[]
) => void
  /** Length of the tune, in bars of four beats. */
  bars?: number
  /** The lowest key, as a MIDI number. */
  low?: number
  /** The highest key, as a MIDI number. */
  high?: number
  /** Beats per minute at the start. */
  tempo?: number
  className?: string
}

const keyNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
const nameOf = (key: number) => `${keyNames[key % 12]}${Math.floor(key / 12) - 1}`
const isBlack = (key: number) => [1, 3, 6, 8, 10].includes(key % 12)
const row = 18

/** One soft plucked note. */
function pluck(audio: AudioContext, key: number, at: number, seconds: number) {
  const tone = audio.createOscillator()
  const soft = audio.createBiquadFilter()
  const loud = audio.createGain()
  const end = at + Math.max(0.12, seconds)
  tone.type = "triangle"
  tone.frequency.value = 440 * 2 ** ((key - 69) / 12)
  soft.type = "lowpass"
  soft.frequency.setValueAtTime(3200, at)
  soft.frequency.exponentialRampToValueAtTime(700, end + 0.2)
  loud.gain.setValueAtTime(0, at)
  loud.gain.linearRampToValueAtTime(0.22, at + 0.008)
  loud.gain.exponentialRampToValueAtTime(0.09, end)
  loud.gain.exponentialRampToValueAtTime(0.0001, end + 0.25)
  tone.connect(soft).connect(loud).connect(audio.destination)
  tone.start(at)
  tone.stop(end + 0.3)
}

export function PianoRoll({ value, onValueChange, bars = 2, low = 60, high = 79, tempo = 100, className }: PianoRollProps) {
  const [box, width] = useWidth<HTMLDivElement>()
  const [speed, setSpeed] = React.useState(tempo)
  const [playing, setPlaying] = React.useState(false)
  const [picked, setPicked] = React.useState<string>()
  const [length, setLength] = React.useState("2")
  const audio = React.useRef<AudioContext>(undefined)
  const head = React.useRef<HTMLDivElement>(null)
  const at = React.useRef(0)
  const notes = React.useRef(value)
  const drag = React.useRef<{ x: number; y: number; note: RollNote; grow: boolean }>(undefined)
  const steps = bars * 16
  const side = 44
  const cell = Math.max(15, (width - side) / steps)
  const keys = Array.from({ length: high - low + 1 }, (_, i) => high - i)
  React.useEffect(() => {
    notes.current = value
  }, [value])
  const sound = () => {
    audio.current ??= new AudioContext()
    if (audio.current.state === "suspended") audio.current.resume()
    return audio.current
  }
  const hear = (key: number) => {
    const context = sound()
    pluck(context, key, context.currentTime, 0.2)
  }
  React.useEffect(() => () => void audio.current?.close(), [])
  React.useEffect(() => {
    if (head.current) head.current.style.translate = `${at.current * cell}px 0`
  }, [cell])
  React.useEffect(() => {
    if (!playing) return
    const context = audio.current!
    const perStep = 60 / speed / 4
    let begin = context.currentTime + 0.05 - at.current * perStep
    let next = at.current
    let frame = 0
    const loop = () => {
      let place = (context.currentTime - begin) / perStep
      if (place >= steps) {
        begin += steps * perStep
        place -= steps
        next -= steps
      }
      // Plans the notes that come in the next moment, around the end too, so edits are heard right away.
      const until = place + 0.12 / perStep
      for (const turn of [0, steps])
        for (const note of notes.current)
          if (note.start + turn >= next && note.start + turn < until)
            pluck(context, note.key, Math.max(context.currentTime, begin + (note.start + turn) * perStep), note.length * perStep)
      next = Math.max(next, until)
      at.current = Math.max(0, place)
      if (head.current) head.current.style.translate = `${at.current * cell}px 0`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [playing, speed, steps, cell])
  const change = (id: string, part: Partial<RollNote>) =>
    onValueChange(
      value.map((note) => {
        if (note.id !== id) return note
        const next = { ...note, ...part }
        next.length = Math.max(1, Math.min(steps, next.length))
        next.start = Math.max(0, Math.min(steps - next.length, next.start))
        next.key = Math.max(low, Math.min(high, next.key))
        if (next.key !== note.key && !playing) hear(next.key)
        return next
      })
    )
  const remove = (id: string) => {
    onValueChange(value.filter((note) => note.id !== id))
    setPicked(undefined)
  }
  const add = (key: number, start: number) => {
    const long = Number(length)
    const note = { id: crypto.randomUUID(), key, start: Math.min(steps - long, start), length: long }
    onValueChange([...value, note])
    setPicked(note.id)
    if (!playing) hear(key)
  }
  return (
    <div className={cn("w-full text-[13px]", className)}>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2.5">
        <div className="flex items-center gap-1.5">
          <SwankButton
            variant="primary"
            className="w-22"
            onClick={() => {
              sound()
              setPlaying(!playing)
            }}
          >
            {playing ? <Pause /> : <Play />} {playing ? "Pause" : "Play"}
          </SwankButton>
          <IconButton
            label="Back to the start"
            onClick={() => {
              at.current = 0
              if (head.current) head.current.style.translate = "0 0"
              setPlaying(false)
            }}
          >
            <SkipBack />
          </IconButton>
        </div>
        <SegmentedControl
          label="Length of new notes"
          value={length}
          onValueChange={setLength}
          options={[
            { value: "1", label: "1/16" },
            { value: "2", label: "1/8" },
            { value: "4", label: "1/4" },
          ]}
        />
        <Slider className="w-44 sm:w-56" label="Tempo" value={speed} min={50} max={200} step={5} onValueChange={setSpeed} />
        <span className="ml-auto flex items-center gap-2 text-xs text-muted-foreground tabular-nums">
          {value.length} notes
          <IconButton label="Remove the selected note" disabled={!picked} onClick={() => picked && remove(picked)}>
            <Trash2 />
          </IconButton>
        </span>
      </div>
      <div ref={box} className="overflow-x-auto overscroll-x-contain rounded-xl bg-background ring-1 ring-border dark:bg-black/25">
        <div className="relative flex" style={{ width: side + steps * cell }}>
          <div className="sticky left-0 z-20 shrink-0 border-r border-black/25 bg-white" style={{ width: side }}>
            {keys.map((key) => (
              <button
                key={key}
                type="button"
                tabIndex={-1}
                aria-label={`Hear ${nameOf(key)}`}
                onClick={() => hear(key)}
                style={{ height: row }}
                className={cn(
                  "relative block w-full cursor-pointer text-right text-[10px] font-medium text-neutral-600 hover:bg-brand-200 active:bg-brand-300",
                  key % 12 === 0 || key % 12 === 5 ? "border-b border-neutral-300" : ""
                )}
              >
                {isBlack(key) && (
                  <span
                    aria-hidden
                    className="absolute inset-y-px left-0 w-7 rounded-r-[3px] bg-linear-to-b from-neutral-700 to-neutral-950 shadow-[1px_1px_2px_rgb(0_0_0/0.4)]"
                  />
                )}
                {key % 12 === 0 && <span className="pr-1">{nameOf(key)}</span>}
              </button>
            ))}
          </div>
          <div
            role="group"
            aria-label={`Notes, ${bars} bars`}
            onClick={(event) => {
              if (event.target !== event.currentTarget) return
              const area = event.currentTarget.getBoundingClientRect()
              add(Math.max(low, high - Math.floor((event.clientY - area.top) / row)), Math.floor((event.clientX - area.left) / cell))
            }}
            className="relative cursor-crosshair"
            style={{ width: steps * cell, height: keys.length * row }}
          >
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full">
              {keys.map((key, i) => (
                <rect key={key} y={i * row} width="100%" height={row} className={cn(isBlack(key) ? "fill-foreground/5" : "fill-transparent")} />
              ))}
              {keys.map(
                (key, i) =>
                  (key % 12 === 0 || key % 12 === 5) && <line key={key} x2="100%" y1={(i + 1) * row} y2={(i + 1) * row} className="stroke-border" />
              )}
              {Array.from({ length: steps }, (_, i) => (
                <line
                  key={i}
                  x1={i * cell}
                  x2={i * cell}
                  y2="100%"
                  className={i % 16 === 0 ? "stroke-foreground/30" : i % 4 === 0 ? "stroke-foreground/14" : "stroke-foreground/6"}
                />
              ))}
            </svg>
            {value.map((note) => (
              <div
                key={note.id}
                role="button"
                tabIndex={0}
                aria-pressed={picked === note.id}
                aria-label={`${nameOf(note.key)}, beat ${Math.floor(note.start / 4) + 1}${note.start % 4 ? ` and ${note.start % 4} sixteenths` : ""}, ${note.length} long`}
                onFocus={() => setPicked(note.id)}
                onDoubleClick={() => remove(note.id)}
                onPointerDown={(event) => {
                  if (event.button) return
                  event.currentTarget.setPointerCapture(event.pointerId)
                  const edge = event.currentTarget.getBoundingClientRect().right - event.clientX
                  drag.current = { x: event.clientX, y: event.clientY, note, grow: edge < Math.min(10, (note.length * cell) / 3) }
                  if (!playing) hear(note.key)
                }}
                onPointerMove={(event) => {
                  if (!drag.current) return
                  const { x, y, note: old, grow } = drag.current
                  const over = Math.round((event.clientX - x) / cell)
                  const next = grow
                    ? { length: Math.min(steps - old.start, old.length + over) }
                    : { start: old.start + over, key: old.key - Math.round((event.clientY - y) / row) }
                  if (Object.entries(next).some(([name, one]) => note[name as "start"] !== one)) change(note.id, next)
                }}
                onPointerUp={() => (drag.current = undefined)}
                onPointerCancel={() => (drag.current = undefined)}
                onKeyDown={(event) => {
                  if (event.key === "Delete" || event.key === "Backspace") return remove(note.id)
                  const [over, up] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key] ?? [0, 0]
                  if (!over && !up) return
                  event.preventDefault()
                  change(
                    note.id,
                    event.shiftKey && over
                      ? { length: Math.min(steps - note.start, note.length + over) }
                      : { start: note.start + over, key: note.key + up }
                  )
                }}
                style={{ left: note.start * cell + 1, width: note.length * cell - 2, top: (high - note.key) * row + 1, height: row - 2 }}
                className={cn(
                  "absolute cursor-grab touch-none truncate rounded-[min(5px,var(--radius,5px))] bg-linear-to-b from-brand-500 to-brand-600 pl-1.5 text-[10px] leading-4 font-medium text-white shadow-sm outline-none select-none active:cursor-grabbing",
                  picked === note.id && "z-10 ring-2 ring-foreground ring-offset-1 ring-offset-background"
                )}
              >
                {note.length * cell > 34 && nameOf(note.key)}
                <span
                  aria-hidden
                  className="absolute inset-y-0 right-0 w-2 cursor-ew-resize after:absolute after:inset-y-1 after:right-1 after:w-0.5 after:rounded-full after:bg-white/60"
                />
              </div>
            ))}
            <div ref={head} aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-0.5 -translate-x-1/2 bg-red-500" />
          </div>
        </div>
      </div>
    </div>
  )
}
