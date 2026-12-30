"use client"

import * as React from "react"
import { ArrowUp, FileText, LoaderCircle, Square, Upload, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type PromptComposerProps = Omit<React.ComponentProps<"form">, "onSubmit" | "children"> & {
  onSend: (text: string) => void
  /** The text. Pass it with `onValueChange` to control it yourself. */
  value?: string
  onValueChange?: (text: string) => void
  defaultValue?: string
  /** While true, the send button becomes a stop button. */
  busy?: boolean
  onStop?: () => void
  /** Called with files that are dropped on the box or pasted into it. */
  onFiles?: (files: File[]) => void
  /** Lets people send without text, for when there is a file. */
  allowEmpty?: boolean
  disabled?: boolean
  placeholder?: string
  /** Buttons on the left of the bottom row. */
  tools?: React.ReactNode
  /** Sits before the send button, such as a model picker. */
  trailing?: React.ReactNode
  /** Chips above the text, such as attached files. */
  attachments?: React.ReactNode
  /** A quiet tray attached under the box. */
  footer?: React.ReactNode
  /** Rows to start with. */
  rows?: number
}

/** Enter sends, Shift+Enter adds a line, and the field grows with its text. */
export function PromptComposer({
  onSend,
  value,
  onValueChange,
  defaultValue = "",
  busy = false,
  onStop,
  onFiles,
  allowEmpty = false,
  disabled = false,
  placeholder = "Send a message",
  tools,
  trailing,
  attachments,
  footer,
  rows = 1,
  className,
  ...props
}: PromptComposerProps) {
  const [own, setOwn] = React.useState(defaultValue)
  const [over, setOver] = React.useState(false)
  const field = React.useRef<HTMLTextAreaElement>(null)
  const text = value ?? own
  const setText = (next: string) => {
    setOwn(next)
    onValueChange?.(next)
  }
  // Browsers without field-sizing get their height from here.
  React.useLayoutEffect(() => {
    if (!field.current || CSS.supports("field-sizing", "content")) return
    field.current.style.height = "auto"
    field.current.style.height = `${field.current.scrollHeight}px`
  }, [text])
  const ready = !disabled && !busy && (allowEmpty || text.trim() !== "")
  const send = () => {
    if (!ready) return
    onSend(text.trim())
    setText("")
    field.current?.focus()
  }
  const stops = busy && Boolean(onStop)
  const icon = "absolute transition-[opacity,scale] duration-200 motion-reduce:transition-none"
  return (
    <form
      {...props}
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      onDragOver={(event) => {
        if (!onFiles || !event.dataTransfer.types.includes("Files")) return
        event.preventDefault()
        setOver(true)
      }}
      onDragLeave={(event) => !event.currentTarget.contains(event.relatedTarget as Node) && setOver(false)}
      onDrop={(event) => {
        if (!onFiles || !event.dataTransfer.files.length) return
        event.preventDefault()
        setOver(false)
        onFiles([...event.dataTransfer.files])
        field.current?.focus()
      }}
      className={cn(
        "relative rounded-3xl bg-muted/70 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_6px_20px_-8px_rgb(0_0_0/0.10)] ring-1 ring-border transition-shadow duration-200 focus-within:shadow-[0_1px_2px_rgb(0_0_0/0.05),0_14px_32px_-12px_rgb(0_0_0/0.18)] focus-within:ring-foreground/22 motion-reduce:transition-none dark:shadow-none",
        className
      )}
    >
      <div
        onMouseDown={(event) => {
          // A press on the empty part of the box goes to the text.
          if ((event.target as HTMLElement).closest("button, a, input, textarea, [popover]")) return
          event.preventDefault()
          field.current?.focus()
        }}
        className={cn("cursor-text rounded-3xl bg-card p-2 dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.05)]", footer && "shadow-xs ring-1 ring-border/70")}
      >
        {attachments && <div className="flex flex-wrap gap-2 p-1 pb-2">{attachments}</div>}
        <textarea
          ref={field}
          rows={rows}
          value={text}
          disabled={disabled}
          aria-label={placeholder}
          placeholder={placeholder}
          enterKeyHint="send"
          onChange={(event) => setText(event.target.value)}
          onPaste={(event) => {
            if (!onFiles || !event.clipboardData.files.length) return
            event.preventDefault()
            onFiles([...event.clipboardData.files])
          }}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
            event.preventDefault()
            send()
          }}
          style={{ minHeight: `${rows * 1.5 + 0.75}rem` }}
          className="field-sizing-content block max-h-52 w-full resize-none overflow-y-auto bg-transparent px-2.5 py-1.5 text-sm leading-6 outline-none [scrollbar-width:thin] placeholder:text-muted-foreground disabled:opacity-60 pointer-coarse:text-base"
        />
        <div className="flex cursor-default items-center gap-0.5 pt-1.5">
          {tools}
          <div className="ml-auto flex items-center gap-1">
            {trailing}
            <SwankButton
              type={stops ? "button" : "submit"}
              variant="primary"
              size="icon"
              aria-label={stops ? "Stop" : "Send"}
              disabled={!stops && !ready}
              onClick={stops ? onStop : undefined}
              className="relative ml-1 rounded-full transition-[background-color,color,scale,box-shadow] duration-200 disabled:bg-foreground/8 disabled:text-muted-foreground disabled:opacity-100 disabled:shadow-none disabled:inset-shadow-none disabled:bg-none dark:disabled:inset-shadow-none"
            >
              <ArrowUp strokeWidth={2.5} className={cn(icon, "size-4!", stops && "scale-50 opacity-0")} />
              <Square className={cn(icon, "size-3! fill-current", !stops && "scale-50 opacity-0")} />
            </SwankButton>
          </div>
        </div>
      </div>
      {footer && <div className="flex items-center gap-2 px-4.5 py-2.5 text-xs text-muted-foreground">{footer}</div>}
      {over && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 rounded-3xl bg-card/90 text-[13px] font-medium text-blue-700 ring-2 ring-blue-500 backdrop-blur-sm ring-inset dark:text-blue-400">
          <Upload aria-hidden className="size-4" />
          Drop to attach
        </div>
      )}
    </form>
  )
}

export type ComposerFileProps = {
  name: string
  /** A second line, such as the size. */ detail?: string
  /** The address of a picture to show instead of the icon. */ image?: string
  icon?: React.ReactNode
  /** Shows a spinner while the file is on its way. */ loading?: boolean
  /** Shows the detail as a problem. */ failed?: boolean
  onRemove?: () => void
  className?: string
}

/** A file inside the composer or a message. */
export function ComposerFile({ name, detail, image, icon, loading, failed, onRemove, className }: ComposerFileProps) {
  return (
    <span
      className={cn(
        "group/file relative inline-flex h-12 max-w-56 cursor-default items-center gap-2.5 rounded-2xl bg-card p-1.5 pr-4 text-left text-[13px] shadow-xs ring-1 ring-border transition-[opacity,scale] duration-200 motion-safe:starting:scale-95 motion-safe:starting:opacity-0",
        failed && "ring-red-500/40",
        className
      )}
    >
      <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-muted text-muted-foreground [&_svg]:size-4">
        {loading ? (
          <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" />
        ) : image ? (
          <img src={image} alt="" className="size-full object-cover" />
        ) : (
          (icon ?? <FileText aria-hidden />)
        )}
      </span>
      <span className="min-w-0">
        <span className="block truncate leading-4 font-medium">{name}</span>
        {detail && <span className={cn("mt-0.5 block truncate text-xs leading-4 text-muted-foreground tabular-nums", failed && "text-red-700 dark:text-red-400")}>{detail}</span>}
      </span>
      {onRemove && (
        <button
          type="button"
          aria-label={`Remove ${name}`}
          onClick={onRemove}
          className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-background opacity-0 shadow-sm ring-2 ring-card transition-opacity outline-none group-hover/file:opacity-100 before:absolute before:-inset-2 focus-visible:opacity-100 focus-visible:ring-ring pointer-coarse:opacity-100"
        >
          <X aria-hidden className="size-3" />
        </button>
      )}
    </span>
  )
}

/** 48200 becomes "48 kB". */
export function fileSize(bytes: number) {
  if (bytes < 1000) return `${bytes} B`
  return bytes < 1e6 ? `${Math.round(bytes / 1000)} kB` : `${(bytes / 1e6).toFixed(1)} MB`
}
