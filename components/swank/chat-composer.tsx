"use client"

import * as React from "react"
import { Blocks, Hand, Mic, Paperclip, Plus, Square, X } from "lucide-react"

import { DropdownMenu } from "@/components/swank/dropdown-menu"
import { ElapsedTime } from "@/components/swank/elapsed-time"
import { IconButton } from "@/components/swank/icon-button"
import { type ChatModel, ModelPicker } from "@/components/swank/model-picker"
import { Popover } from "@/components/swank/popover"
import { PromptComposer } from "@/components/swank/prompt-composer"
import { Switch } from "@/components/swank/switch"

export type ComposerApp = { name: string; icon: React.ReactNode; on: boolean }
export type ChatComposerProps = {
  models: ChatModel[]
  apps: ComposerApp[]
  onAppChange: (name: string, on: boolean) => void
  onSend: (message: { text: string; model: string; asks: string }) => void
  busy?: boolean
  onStop?: () => void
  className?: string
}
const modes = [
  { value: "Ask first", description: "Checks with you before it acts" },
  { value: "Act alone", description: "Goes ahead and tells you after" },
  { value: "Only read", description: "Looks, but changes nothing" },
]

export function ChatComposer({ models, apps, onAppChange, onSend, busy, onStop, className }: ChatComposerProps) {
  const [model, setModel] = React.useState(models[0].name)
  const [asks, setAsks] = React.useState("Ask first")
  const [recording, setRecording] = React.useState(false)
  const [files, setFiles] = React.useState<string[]>([])
  const picker = React.useRef<HTMLInputElement>(null)
  return (
    <PromptComposer
      className={className}
      busy={busy}
      onStop={onStop}
      rows={2}
      placeholder="Ask for anything"
      onSend={(text) => {
        onSend({ text, model, asks })
        setFiles([])
      }}
      attachments={
        files.length > 0 || recording ? (
          <>
            {recording && (
              <span role="status" className="flex h-7 items-center gap-2 rounded-lg bg-red-500/10 px-2.5 text-xs text-red-700 dark:text-red-300">
                <span className="size-2 animate-pulse rounded-full bg-red-600 motion-reduce:animate-none" />
                Listening <ElapsedTime />
              </span>
            )}
            {files.map((file) => (
              <span key={file} className="flex h-7 items-center gap-1.5 rounded-lg bg-muted pr-1 pl-2 text-xs">
                <Paperclip aria-hidden className="size-3" />
                {file}
                <button
                  type="button"
                  aria-label={`Remove ${file}`}
                  onClick={() => setFiles(files.filter((name) => name !== file))}
                  className="rounded p-0.5 outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="size-3" />
                </button>
              </span>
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
              setFiles([...files, ...[...(event.target.files ?? [])].map((file) => file.name)])
              event.target.value = ""
            }}
          />
          <IconButton label="Attach files" onClick={() => picker.current?.click()}>
            <Plus />
          </IconButton>
          <Popover
            label="Apps"
            placement="top-start"
            title="Apps it can use"
            trigger={
              <>
                <Blocks />
                <span className="tabular-nums">{apps.filter((app) => app.on).length}</span>
              </>
            }
            triggerProps={{ variant: "ghost", size: "sm", "aria-label": "Apps" }}
          >
            <div className="w-56 space-y-3 pt-1">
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
                {asks}
              </>
            }
            triggerProps={{ variant: "ghost", size: "sm" }}
            items={modes.map((mode) => ({ label: mode.value, checked: mode.value === asks, onSelect: () => setAsks(mode.value) }))}
          />
        </>
      }
      trailing={
        <>
          <ModelPicker models={models} value={model} onValueChange={setModel} />
          <IconButton
            label={recording ? "Stop recording" : "Record a voice note"}
            pressed={recording}
            onClick={() => {
              if (recording) setFiles([...files, "Voice note"])
              setRecording(!recording)
            }}
          >
            {recording ? <Square className="fill-current" /> : <Mic />}
          </IconButton>
        </>
      }
    />
  )
}
