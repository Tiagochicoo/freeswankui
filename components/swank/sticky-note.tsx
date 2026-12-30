"use client"

import * as React from "react"

import { CanvasObject, type CanvasObjectProps } from "@/components/swank/canvas-object"
import { cn } from "@/lib/utils"

export const noteColors = {
  yellow: "bg-amber-200 text-amber-950 dark:bg-[#574412] dark:text-amber-100",
  pink: "bg-pink-200 text-pink-950 dark:bg-[#5b2340] dark:text-pink-100",
  blue: "bg-sky-200 text-sky-950 dark:bg-[#173f58] dark:text-sky-100",
  green: "bg-emerald-200 text-emerald-950 dark:bg-[#17493a] dark:text-emerald-100",
  violet: "bg-violet-200 text-violet-950 dark:bg-[#3c2c66] dark:text-violet-100",
  gray: "bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100",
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

/** Shorter notes get larger type. */
const sizeFor = (text: string) =>
  text.length < 24
    ? "text-xl leading-6"
    : text.length < 60
      ? "text-base leading-5"
      : text.length < 120
        ? "text-[13px] leading-[18px]"
        : "text-[11px] leading-[15px]"

export function StickyNote({
  text,
  onTextChange,
  color = "yellow",
  author,
  footer,
  width = 168,
  height = 168,
  className,
  ...props
}: StickyNoteProps) {
  const [editing, setEditing] = React.useState(false)
  const root = React.useRef<HTMLDivElement>(null)
  const edit = () => onTextChange && !props.locked && setEditing(true)
  const type = cn("w-full font-medium tracking-[-0.01em]", sizeFor(text))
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
      className={cn(
        "flex flex-col rounded-md p-3.5 shadow-[0_1px_1px_rgb(0_0_0/0.08),0_10px_18px_-8px_rgb(0_0_0/0.28)]",
        noteColors[color],
        className
      )}
      {...props}
    >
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
          className={cn(type, "min-h-0 flex-1 cursor-text resize-none bg-transparent outline-none select-text")}
        />
      ) : (
        <p className={cn(type, "min-h-0 flex-1 overflow-hidden break-words whitespace-pre-wrap", !text && "opacity-50")}>
          {text || "Write something"}
        </p>
      )}
      {(author || footer) && (
        <div className="mt-2 flex items-center justify-between gap-2 text-[11px]">
          <span className="truncate opacity-70">{author}</span>
          {footer}
        </div>
      )}
    </CanvasObject>
  )
}
