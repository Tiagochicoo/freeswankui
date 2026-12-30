"use client"

import * as React from "react"

import { CanvasObject, type CanvasObjectProps } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export const noteColors = {
  yellow: "bg-[#fde48a] text-amber-950 dark:bg-[#5d4a16] dark:text-amber-100",
  pink: "bg-[#fbcfe1] text-pink-950 dark:bg-[#5b2745] dark:text-pink-100",
  blue: "bg-[#bfe3fb] text-sky-950 dark:bg-[#1c425c] dark:text-sky-100",
  green: "bg-[#bdeccb] text-emerald-950 dark:bg-[#1c4c3b] dark:text-emerald-100",
  violet: "bg-[#dcd3fc] text-violet-950 dark:bg-[#40306b] dark:text-violet-100",
  gray: "bg-[#e9e7e3] text-neutral-900 dark:bg-[#444240] dark:text-neutral-100",
}
export type NoteColor = keyof typeof noteColors

export type StickyNoteProps = Omit<CanvasObjectProps, "label" | "children" | "color"> & {
  text: string
  /** Leave out for a note that can't be changed. */
  onTextChange?: (text: string) => void
  color?: NoteColor
  author?: string
  /** Shown in the bottom corner, such as votes or a reaction. */
  footer?: React.ReactNode
}

const sizes = [22, 20, 18, 16, 15, 14, 13, 12, 11]

/** The largest type that fits the text into the note. */
function sizeFor(text: string, width: number, height: number) {
  const words = (text || "Write something").split(/\s+/)
  return (
    sizes.find((size) => {
      const room = Math.floor(width / (size * 0.56))
      let lines = 1
      let used = 0
      for (const word of words) {
        if (word.length > room && size > 11) return false
        if (used && used + 1 + word.length > room) {
          lines++
          used = word.length
        } else used += (used ? 1 : 0) + word.length
      }
      lines += text.split("\n").length - 1
      return lines * size * 1.28 <= height * 0.86
    }) ?? 11
  )
}

export function StickyNote({
  text,
  onTextChange,
  color = "yellow",
  author,
  footer,
  width = 168,
  height = 168,
  className,
  style,
  ...props
}: StickyNoteProps) {
  const [editing, setEditing] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const edit = () => onTextChange && !props.locked && setEditing(true)
  const pad = Math.round(Math.max(10, Math.min(18, width / 11)))
  const type = "w-full font-medium tracking-[-0.012em]"
  const size = { fontSize: sizeFor(text, width - pad * 2, height - pad * 2 - (author || footer ? 22 : 0)), lineHeight: 1.28 }
  const under = "absolute -z-20 h-1/3 w-[46%] bg-black/45 blur-[5px] transition-[translate,opacity] duration-200 dark:bg-black/80"
  return (
    <CanvasObject
      ref={root}
      label={`Note${author ? ` by ${author}` : ""}: ${text || "empty"}`}
      width={width}
      height={height}
      onDoubleClick={edit}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget || event.key !== "Enter") return
        event.preventDefault()
        edit()
      }}
      className={cn("group/note isolate flex flex-col rounded-[3px]", noteColors[color], "bg-transparent dark:bg-transparent", className)}
      style={{ padding: pad, ...style }}
      {...props}
    >
      {/* The lower corners lift off the board, so the shadow is deepest there. It drops further while the note is held. */}
      <span aria-hidden className={cn(under, "bottom-1.5 left-1 -rotate-3 opacity-55 group-active/note:translate-y-1.5 group-active/note:opacity-40")} />
      <span aria-hidden className={cn(under, "right-1 bottom-1.5 rotate-3 opacity-70 group-active/note:translate-y-1.5 group-active/note:opacity-50")} />
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 rounded-[2px] rounded-br-[44%_5px] rounded-bl-[30%_3px] shadow-[0_1px_1px_rgb(0_0_0/0.10),0_4px_10px_-4px_rgb(0_0_0/0.18),inset_0_0_0_0.5px_rgb(0_0_0/0.05),inset_0_1px_0_rgb(255_255_255/0.5)] dark:shadow-[0_1px_1px_rgb(0_0_0/0.4),0_4px_10px_-4px_rgb(0_0_0/0.5),inset_0_0_0_0.5px_rgb(255_255_255/0.05),inset_0_1px_0_rgb(255_255_255/0.12)]",
          noteColors[color]
        )}
      >
        {/* Light from the top left, a soft fold under the glued strip, and the corner that turns up. */}
        <span className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(to_bottom,rgb(0_0_0/0.045),transparent_15%,rgb(255_255_255/0.22)_24%,transparent_58%,rgb(0_0_0/0.05))] dark:bg-[linear-gradient(to_bottom,rgb(0_0_0/0.14),transparent_15%,rgb(255_255_255/0.05)_24%,transparent_58%,rgb(0_0_0/0.16))]" />
        <span className="absolute inset-0 rounded-[inherit] bg-[radial-gradient(120%_90%_at_100%_100%,rgb(255_255_255/0.4),transparent_34%)] dark:bg-[radial-gradient(120%_90%_at_100%_100%,rgb(255_255_255/0.07),transparent_34%)]" />
      </span>
      {editing ? (
        <textarea
          autoFocus
          aria-label="Note text"
          value={text}
          onChange={(event) => onTextChange?.(event.target.value)}
          onFocus={(event) => event.target.select()}
          onBlur={() => setEditing(false)}
          onKeyDown={(event) => {
            event.stopPropagation()
            if (event.key !== "Escape") return
            setEditing(false)
            root.current?.focus()
          }}
          className={cn(type, "min-h-0 flex-1 cursor-text resize-none bg-transparent caret-blue-600 outline-none select-text dark:caret-blue-300")}
          style={size}
        />
      ) : (
        <p className={cn(type, "min-h-0 flex-1 overflow-hidden break-words whitespace-pre-wrap", !text && "opacity-60")} style={size}>
          {text || "Write something"}
        </p>
      )}
      {(author || footer) && (
        <div className="mt-1.5 flex h-4 shrink-0 items-center justify-between gap-2 text-[11px]">
          <span className="truncate opacity-75">{author}</span>
          {footer}
        </div>
      )}
    </CanvasObject>
  )
}
