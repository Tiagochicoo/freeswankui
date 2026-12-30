"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { Kbd } from "@/components/swank/kbd"
import { floating } from "@/components/swank/popover"
import { Tooltip } from "@/components/swank/tooltip"
import { cn } from "@/lib/utils"

export type CanvasTool = { id: string; label: string; icon: React.ReactNode; /** One key, such as "v". */ keys?: string }
export type CanvasToolGroup = { label: string; tools: CanvasTool[] }

export type CanvasToolbarProps = {
  label?: string
  /** A tool, a group that opens a menu, or "line" for a divider. */
  tools: (CanvasTool | CanvasToolGroup | "line")[]
  value: string
  onValueChange: (id: string) => void
  orientation?: "horizontal" | "vertical"
  /** Listens for the tool keys on the whole page, except while someone types. */
  shortcuts?: boolean
  /** Anything after the tools, such as undo and redo. */
  children?: React.ReactNode
  className?: string
}

const isGroup = (tool: CanvasTool | CanvasToolGroup): tool is CanvasToolGroup => "tools" in tool

function ToolButton({ tool, active, onPick, ...props }: { tool: CanvasTool; active: boolean; onPick: () => void } & React.ComponentProps<"button">) {
  return (
    <Tooltip label={tool.label} keys={tool.keys}>
      <button
        type="button"
        role="radio"
        aria-checked={active}
        aria-label={tool.label}
        onClick={onPick}
        className={cn(
          "flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-[background-color,color,scale,box-shadow] duration-200 ease-[cubic-bezier(0.3,1.6,0.5,1)] outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring active:scale-92 motion-reduce:transition-none pointer-coarse:size-10 [&_svg]:size-4",
          active && "bg-primary bg-linear-to-b from-white/18 to-transparent text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_1px_2px_rgb(0_0_0/0.25)] hover:bg-primary hover:text-primary-foreground dark:from-transparent dark:to-black/10"
        )}
        {...props}
      >
        {tool.icon}
      </button>
    </Tooltip>
  )
}

function ToolGroup({
  group,
  value,
  onPick,
  tabIndex,
  up,
}: {
  group: CanvasToolGroup
  value: string
  onPick: (id: string) => void
  tabIndex: number
  up: boolean
}) {
  const id = React.useId()
  const menu = React.useRef<HTMLDivElement>(null)
  const [last, setLast] = React.useState(group.tools[0].id)
  const current = group.tools.find((tool) => tool.id === value)
  if (current && current.id !== last) setLast(current.id)
  const shown = current ?? group.tools.find((tool) => tool.id === last)!
  return (
    <span className={cn("flex items-center", !up && "flex-col")}>
      <ToolButton tool={shown} active={Boolean(current)} onPick={() => onPick(shown.id)} tabIndex={tabIndex} />
      <button
        type="button"
        popoverTarget={id}
        aria-haspopup="menu"
        aria-label={`More ${group.label.toLowerCase()}`}
        className={cn(
          "flex items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
          up ? "h-8 w-4 pointer-coarse:h-10 pointer-coarse:w-5" : "h-4 w-8 pointer-coarse:h-5 pointer-coarse:w-10"
        )}
      >
        <ChevronDown aria-hidden className={cn("size-3", up ? "rotate-180" : "-rotate-90")} />
      </button>
      <div
        ref={menu}
        id={id}
        popover="auto"
        role="menu"
        aria-label={group.label}
        onKeyDown={(event) => {
          event.stopPropagation()
          const all = [...event.currentTarget.querySelectorAll("button")]
          const at = all.indexOf(document.activeElement as HTMLButtonElement)
          if (event.key === "ArrowDown") all[(at + 1) % all.length].focus()
          else if (event.key === "ArrowUp") all.at(at - 1)!.focus()
          else return
          event.preventDefault()
        }}
        className={cn(floating(up ? "top-start" : "right-start"), "w-44 p-1")}
      >
        {group.tools.map((tool, i) => (
          <button
            key={tool.id}
            type="button"
            role="menuitemradio"
            aria-checked={tool.id === shown.id}
            autoFocus={i === 0}
            onClick={() => {
              onPick(tool.id)
              menu.current?.hidePopover()
            }}
            className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-left outline-none hover:bg-muted focus-visible:bg-muted [&_svg]:size-4 [&_svg]:text-muted-foreground"
          >
            {tool.icon}
            {tool.label}
            <span className="ml-auto flex items-center gap-1.5">
              {tool.id === shown.id && <span aria-hidden className="size-1.5 rounded-full bg-brand-500" />}
              {tool.keys && <Kbd keys={tool.keys} />}
            </span>
          </button>
        ))}
      </div>
    </span>
  )
}

export function CanvasToolbar({
  label = "Tools",
  tools,
  value,
  onValueChange,
  orientation = "horizontal",
  shortcuts,
  children,
  className,
}: CanvasToolbarProps) {
  const across = orientation === "horizontal"
  const latest = React.useRef({ tools, onValueChange })
  React.useEffect(() => {
    latest.current = { tools, onValueChange }
  })
  React.useEffect(() => {
    if (!shortcuts) return
    const listen = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || (event.target as Element).closest?.("input, textarea, select, [contenteditable=true]"))
        return
      const all = latest.current.tools.flatMap((tool) => (tool === "line" ? [] : isGroup(tool) ? tool.tools : [tool]))
      const hit = all.find((tool) => tool.keys?.toLowerCase() === event.key.toLowerCase())
      if (hit) latest.current.onValueChange(hit.id)
    }
    addEventListener("keydown", listen)
    return () => removeEventListener("keydown", listen)
  }, [shortcuts])
  return (
    <div
      className={cn(
        "flex w-fit items-center gap-0.5 rounded-2xl bg-popover p-1 text-[13px] text-popover-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_1px_2px_rgb(0_0_0/0.08),0_12px_32px_-10px_rgb(0_0_0/0.3)] ring-1 ring-border",
        !across && "flex-col",
        className
      )}
    >
      <div
        role="radiogroup"
        aria-label={label}
        aria-orientation={orientation}
        className={cn("flex items-center gap-0.5", !across && "flex-col")}
        onKeyDown={(event) => {
          const move = { [across ? "ArrowRight" : "ArrowDown"]: 1, [across ? "ArrowLeft" : "ArrowUp"]: -1 }[event.key]
          if (!move || !(event.target as Element).matches("[role=radio]")) return
          event.preventDefault()
          event.stopPropagation()
          const all = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=radio]")]
          const next = all[(all.indexOf(event.target as HTMLElement) + move + all.length) % all.length]
          next.focus()
          next.click()
        }}
      >
        {tools.map((tool, i) =>
          tool === "line" ? (
            <span key={i} aria-hidden className={cn("bg-border", across ? "mx-1 h-5 w-px" : "my-1 h-px w-5")} />
          ) : isGroup(tool) ? (
            <ToolGroup
              key={tool.label}
              group={tool}
              value={value}
              onPick={onValueChange}
              up={across}
              tabIndex={tool.tools.some((one) => one.id === value) ? 0 : -1}
            />
          ) : (
            <ToolButton
              key={tool.id}
              tool={tool}
              active={tool.id === value}
              onPick={() => onValueChange(tool.id)}
              tabIndex={tool.id === value ? 0 : -1}
            />
          )
        )}
      </div>
      {children && (
        <>
          <span aria-hidden className={cn("bg-border", across ? "mx-1 h-5 w-px" : "my-1 h-px w-5")} />
          {children}
        </>
      )}
    </div>
  )
}
