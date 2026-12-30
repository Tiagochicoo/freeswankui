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
export function CommandList({ commands, onRun, placeholder = "Type a command or search", autoFocus, className }: CommandListProps) {
  const id = React.useId()
  const [query, setQuery] = React.useState("")
  const [cursor, setCursor] = React.useState(0)
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const found = commands.filter((command) =>
    words.every((word) => `${command.label} ${command.detail ?? ""} ${command.group ?? ""}`.toLowerCase().includes(word))
  )
  const run = (command?: Command) => {
    if (!command) return
    command.onSelect?.()
    onRun?.(command)
  }
  return (
    <div className={cn("w-full overflow-hidden rounded-2xl bg-popover text-[13px] text-popover-foreground", className)}>
      <div className="flex items-center gap-2.5 border-b border-border/70 px-4">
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
            setCursor(0)
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") setCursor((cursor + 1) % Math.max(1, found.length))
            else if (event.key === "ArrowUp") setCursor((cursor - 1 + found.length) % Math.max(1, found.length))
            else if (event.key === "Enter") run(found[cursor])
            else return
            event.preventDefault()
          }}
          className="h-12 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <ul id={`${id}-list`} role="listbox" aria-label="Commands" className="max-h-72 overflow-y-auto p-1.5">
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
              ref={(node) => {
                if (i === cursor && query) node?.scrollIntoView({ block: "nearest" })
              }}
              onPointerMove={() => setCursor(i)}
              onClick={() => run(command)}
              className={cn(
                "flex h-9 cursor-pointer items-center gap-3 rounded-lg px-2.5 [&_svg]:size-4 [&_svg]:shrink-0",
                i === cursor && "bg-accent text-accent-foreground"
              )}
            >
              <span className="text-muted-foreground">{command.icon}</span>
              <span className="font-medium whitespace-nowrap">{command.label}</span>
              <span className="min-w-0 flex-1 truncate text-muted-foreground">{command.detail}</span>
              {command.keys && <Kbd keys={command.keys} />}
            </li>
          </React.Fragment>
        ))}
        {found.length === 0 && (
          <li role="presentation" className="py-10 text-center text-muted-foreground">
            Nothing matches "{query}".
          </li>
        )}
      </ul>
      <div className="flex gap-4 border-t border-border/70 px-4 py-2 text-xs text-muted-foreground">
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
    if (open) dialog.current?.showModal()
    else dialog.current?.close()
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
      className="mx-auto mt-[12vh] w-full max-w-xl rounded-2xl bg-transparent shadow-2xl ring-1 ring-border backdrop:bg-black/30"
    >
      {open && <CommandList commands={commands} autoFocus onRun={() => onOpenChange(false)} />}
    </dialog>
  )
}
