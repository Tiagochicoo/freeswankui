"use client"

import * as React from "react"
import { Search } from "lucide-react"

import { Kbd } from "@/components/swank/kbd"
import { cn } from "@/lib/utils"

export type Command = { label: string; detail?: string; group?: string; icon?: React.ReactNode; keys?: string; onSelect?: () => void }

export type CommandListProps = {
  commands: Command[]
  onRun?: (command: Command) => void
  placeholder?: string
  autoFocus?: boolean
  className?: string
}

/** The searchable list on its own. CommandMenu puts it in a dialog. */
export function CommandList({ commands, onRun, placeholder = "Where do you want to go?", autoFocus, className }: CommandListProps) {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [cursor, setCursor] = React.useState(0)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = commands.filter((command) =>
    words.every((word) => `${command.label} ${command.detail ?? ""} ${command.group ?? ""}`.toLowerCase().includes(word))
  )
  const list = React.useRef<HTMLUListElement>(null)
  const go = (index: number) => {
    setCursor(index)
    // At the top, show the group title above the first row too.
    if (index === 0) list.current?.scrollTo({ top: 0 })
    else list.current?.querySelectorAll("[role=option]")[index]?.scrollIntoView({ block: "nearest" })
  }
  const run = (command?: Command) => {
    if (!command) return
    command.onSelect?.()
    onRun?.(command)
  }
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground", className)}>
      <div className="flex items-center gap-2.5 border-b border-foreground/8 px-4">
        <Search aria-hidden className="size-4 text-muted-foreground" />
        <input
          role="combobox"
          aria-label="Search commands"
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={found[cursor] ? `${id}-${cursor}` : undefined}
          autoFocus={autoFocus}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            go(0)
          }}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            else if (event.key === "ArrowDown") go((cursor + 1) % Math.max(1, found.length))
            else if (event.key === "ArrowUp") go((cursor - 1 + found.length) % Math.max(1, found.length))
            else if (event.key === "Enter") run(found[cursor])
            else return
            event.preventDefault()
          }}
          className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none pointer-coarse:text-base placeholder:text-muted-foreground"
        />
      </div>
      <ul ref={list} id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-80 scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5">
        {found.map((command, i) => (
          <React.Fragment key={(command.group ?? "") + command.label}>
            {command.group && command.group !== found[i - 1]?.group && (
              <li role="presentation" className="px-2.5 pt-2.5 pb-1 text-[11px] text-muted-foreground">
                {command.group}
              </li>
            )}
            <li
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === cursor}
              onPointerMove={() => i !== cursor && setCursor(i)}
              onClick={() => run(command)}
              className={cn(
                "flex h-9 cursor-pointer items-center gap-3 rounded-[10px] px-2.5 pointer-coarse:h-11 [&_svg]:size-4 [&_svg]:shrink-0",
                i === cursor && "bg-accent text-accent-foreground"
              )}
            >
              {command.icon && <span className={cn(i === cursor ? "text-foreground" : "text-muted-foreground")}>{command.icon}</span>}
              <span className="font-medium whitespace-nowrap">{command.label}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{command.detail}</span>
              {command.keys && <Kbd keys={command.keys} className={cn(i === cursor && "bg-foreground/8")} />}
            </li>
          </React.Fragment>
        ))}
        {found.length === 0 && (
          <li role="presentation" className="py-10 text-center text-muted-foreground">
            Nothing matches "{query}".
          </li>
        )}
      </ul>
      <div className="flex gap-4 border-t border-foreground/8 bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Kbd keys="up" />
          <Kbd keys="down" />
          Move
        </span>
        <span className="flex items-center gap-1.5">
          <Kbd keys="enter" />
          Open
        </span>
      </div>
    </div>
  )
}

/** Opens with Cmd or Ctrl K. */
export function CommandMenu({ commands, open, onOpenChange }: { commands: Command[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const dialog = React.useRef<HTMLDialogElement>(null)
  React.useEffect(() => {
    if (!open) dialog.current?.close()
    else if (!dialog.current?.open) dialog.current?.showModal()
  }, [open])
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      onOpenChange(!open)
    }
    addEventListener("keydown", listen)
    return () => removeEventListener("keydown", listen)
  }, [open, onOpenChange])
  return (
    <dialog
      ref={dialog}
      aria-label="Command menu"
      onClose={() => onOpenChange(false)}
      onClick={(event) => event.target === event.currentTarget && onOpenChange(false)}
      className={cn(
        "mx-auto mt-[12vh] w-[calc(100%-1.5rem)] max-w-xl overflow-hidden rounded-2xl bg-popover shadow-[0_4px_10px_-2px_rgb(0_0_0/0.08),0_32px_64px_-16px_rgb(0_0_0/0.35)] ring-1 ring-foreground/9 dark:shadow-[0_32px_80px_-8px_rgb(0_0_0/0.8)] dark:ring-white/12",
        "scale-[0.98] opacity-0 transition-[opacity,scale,overlay,display] transition-discrete duration-100 not-open:pointer-events-none open:scale-100 open:opacity-100 open:duration-200 open:ease-[cubic-bezier(0.2,1.2,0.4,1)] starting:open:scale-[0.96] starting:open:opacity-0 motion-reduce:transition-none",
        "backdrop:bg-black/0 backdrop:transition-[background-color,overlay,display] backdrop:duration-150 backdrop:transition-discrete open:backdrop:bg-black/35 starting:open:backdrop:bg-black/0"
      )}
    >
      {open && <CommandList commands={commands} autoFocus onRun={() => onOpenChange(false)} />}
    </dialog>
  )
}
