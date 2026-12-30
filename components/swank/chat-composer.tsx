"use client"

import * as React from "react"
import { Blocks, Check, Hand, Mic, Plus, X } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { clock, useSeconds } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { type ChatModel, type Effort, ModelPicker } from "@/components/swank/model-picker"
import { Popover } from "@/components/swank/popover"
import { ComposerFile, fileSize, PromptComposer } from "@/components/swank/prompt-composer"
import { Switch } from "@/components/swank/switch"
import { cn } from "@/lib/utils"

export type ComposerApp = { name: string; icon: React.ReactNode; on: boolean }
export type ChatComposerMessage = {
  text: string
  model: string
  asks: string
  effort?: Effort
  files: File[]
  /** Seconds of recorded voice, when there is any. */ voice?: number
}
export type ChatComposerProps = {
  models: ChatModel[]
  apps: ComposerApp[]
  onAppChange: (name: string, on: boolean) => void
  onSend: (message: ChatComposerMessage) => void
  /** Called when a recording starts, is kept or is thrown away. Record the sound here. */
  onRecord?: (state: "start" | "keep" | "discard") => void
  /** Files to start with. */
  defaultFiles?: File[]
  /** What the "when to ask" menu offers. */
  modes?: string[]
  busy?: boolean
  onStop?: () => void
  placeholder?: string
  className?: string
}

const wave = "@keyframes swank-voice-bar { 0%, 100% { scale: 1 .25 } 50% { scale: 1 1 } }"

/** Pictures get an address to show, which is dropped again when they go. */
function useThumbs(files: File[]) {
  const [thumbs, setThumbs] = React.useState<Map<File, string>>(new Map())
  React.useEffect(() => {
    const next = new Map(files.filter((file) => file.type.startsWith("image/")).map((file) => [file, URL.createObjectURL(file)]))
    setThumbs(next)
    return () => next.forEach((url) => URL.revokeObjectURL(url))
  }, [files])
  return thumbs
}

export function ChatComposer({
  models,
  apps,
  onAppChange,
  onSend,
  onRecord,
  defaultFiles = [],
  modes = ["Ask first", "Act alone", "Only read"],
  busy,
  onStop,
  placeholder = "Ask for anything",
  className,
}: ChatComposerProps) {
  const [model, setModel] = React.useState(models[0].name)
  const [effort, setEffort] = React.useState<Effort>()
  const [asks, setAsks] = React.useState(modes[0])
  const [recording, setRecording] = React.useState(false)
  const [voice, setVoice] = React.useState<number>()
  const [files, setFiles] = React.useState(defaultFiles)
  const picker = React.useRef<HTMLInputElement>(null)
  const thumbs = useThumbs(files)
  const add = (list: File[]) => setFiles((old) => [...old, ...list])
  const stopRecording = (seconds?: number) => {
    setRecording(false)
    if (seconds !== undefined) setVoice(seconds)
    onRecord?.(seconds === undefined ? "discard" : "keep")
  }
  const on = apps.filter((app) => app.on).length
  return (
    <div className={cn("@container w-full", className)}>
      <PromptComposer
        busy={busy}
        onStop={onStop}
        rows={2}
        placeholder={placeholder}
        onFiles={add}
        allowEmpty={files.length > 0 || voice !== undefined}
        onSend={(text) => {
          onSend({ text, model, asks, effort: models.find((item) => item.name === model)?.thinks ? effort : undefined, files, voice })
          setFiles([])
          setVoice(undefined)
        }}
        attachments={
          files.length > 0 || recording || voice !== undefined ? (
            <>
              {recording && <Recorder onDone={stopRecording} />}
              {voice !== undefined && <ComposerFile name="Voice note" detail={clock(voice)} icon={<Mic aria-hidden />} onRemove={() => setVoice(undefined)} />}
              {files.map((file, i) => (
                <ComposerFile
                  key={`${file.name}-${i}`}
                  name={file.name}
                  detail={fileSize(file.size)}
                  image={thumbs.get(file)}
                  onRemove={() => setFiles(files.filter((_, n) => n !== i))}
                />
              ))}
            </>
          ) : undefined
        }
        tools={
          <>
            <input
              ref={picker}
              type="file"
              multiple
              hidden
              onChange={(event) => {
                add([...(event.target.files ?? [])])
                event.target.value = ""
              }}
            />
            <IconButton label="Attach files" onClick={() => picker.current?.click()}>
              <Plus className="size-4!" />
            </IconButton>
            <Popover
              label="Apps"
              placement="top-start"
              title="Apps it can use"
              trigger={
                <>
                  <Blocks />
                  <span className="tabular-nums">{on}</span>
                </>
              }
              triggerProps={{ variant: "ghost", "aria-label": `Apps, ${on} on`, className: "gap-1.5 px-2" }}
            >
              <div className="w-56 space-y-3 pt-3">
                {apps.map((app) => (
                  <Switch
                    key={app.name}
                    row
                    label={
                      <span className="flex items-center gap-2 font-normal [&_svg]:size-4">
                        {app.icon}
                        {app.name}
                      </span>
                    }
                    checked={app.on}
                    onCheckedChange={(on) => onAppChange(app.name, on)}
                  />
                ))}
              </div>
            </Popover>
            <DropdownMenu
              label="When to ask"
              placement="top-start"
              trigger={
                <>
                  <Hand />
                  <span className="hidden @md:inline">{asks}</span>
                </>
              }
              triggerProps={{ variant: "ghost", "aria-label": `When to ask: ${asks}`, className: "gap-1.5 px-2" }}
              items={modes.map((mode) => ({ label: mode, checked: mode === asks, onSelect: () => setAsks(mode) }))}
            />
          </>
        }
        trailing={
          <>
            <ModelPicker models={models} value={model} onValueChange={setModel} effort={effort} onEffortChange={setEffort} />
            <IconButton
              label="Record a voice note"
              pressed={recording}
              disabled={recording}
              onClick={() => {
                setVoice(undefined)
                setRecording(true)
                onRecord?.("start")
              }}
            >
              <Mic />
            </IconButton>
          </>
        }
      />
    </div>
  )
}

function Recorder({ onDone }: { onDone: (seconds?: number) => void }) {
  const seconds = useSeconds(true)
  return (
    <span className="flex h-12 w-full items-center gap-3 rounded-2xl bg-red-500/8 pr-1.5 pl-4 text-[13px] text-red-700 dark:text-red-300">
      <style href="swank-voice-bar" precedence="default">
        {wave}
      </style>
      <span role="status" className="sr-only">
        Recording
      </span>
      <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-full bg-red-600 motion-reduce:animate-none" />
      <span role="timer" className="w-8 font-medium tabular-nums">
        {clock(seconds)}
      </span>
      <span aria-hidden className="flex h-6 min-w-0 flex-1 items-center gap-[3px] overflow-hidden [mask-image:linear-gradient(90deg,#000_85%,transparent)]">
        {Array.from({ length: 64 }, (_, i) => (
          <span
            key={i}
            className="w-[3px] shrink-0 rounded-full bg-current opacity-60 motion-safe:animate-[swank-voice-bar_var(--time)_ease-in-out_infinite]"
            style={
              {
                height: `${25 + Math.abs(Math.sin(i * 1.9) * Math.cos(i * 0.55)) * 75}%`,
                "--time": `${0.7 + ((i * 37) % 10) / 14}s`,
                animationDelay: `${-((i * 53) % 17) / 10}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
      <IconButton label="Throw away" className="text-inherit hover:bg-red-500/12 hover:text-inherit" onClick={() => onDone()}>
        <X className="size-4!" />
      </IconButton>
      <IconButton label="Keep recording" variant="danger" onClick={() => onDone(Math.max(1, seconds))}>
        <Check className="size-4!" />
      </IconButton>
    </span>
  )
}
