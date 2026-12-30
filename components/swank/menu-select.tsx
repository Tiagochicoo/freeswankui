"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { cn } from "@/lib/utils"

export type MenuOption<T extends string> = { value: T; label?: string; icon?: React.ReactNode; description?: string }

export type MenuSelectProps<T extends string> = {
  label: string
  icon?: React.ReactNode
  options: readonly (T | MenuOption<T>)[]
  value: T
  onValueChange: (value: T) => void
  align?: "start" | "end"
  side?: "top" | "bottom"
  variant?: "outline" | "ghost"
  className?: string
}

/** A compact select: a button with a listbox. Arrow keys, Home, End, Enter and Escape work. */
export function MenuSelect<T extends string>({
  label,
  icon,
  options: given,
  value,
  onValueChange,
  align = "start",
  side = "bottom",
  variant = "outline",
  className,
}: MenuSelectProps<T>) {
  const options = given.map((option): MenuOption<T> => (typeof option === "string" ? { value: option } : option))
  const current = options.find((option) => option.value === value)
  const id = React.useId()
  const root = React.useRef<HTMLDivElement>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const list = React.useRef<HTMLUListElement>(null)
  const [open, setOpen] = React.useState(false)
  const [cursor, setCursor] = React.useState(0)

  React.useEffect(() => {
    if (!open) return
    list.current?.focus()
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", close)
    return () => document.removeEventListener("pointerdown", close)
  }, [open])

  const show = () => {
    setCursor(Math.max(0, options.findIndex((option) => option.value === value)))
    setOpen(true)
  }
  const hide = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  const choose = (option: T) => {
    onValueChange(option)
    hide()
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    const last = options.length - 1
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, cursor + 1),
      ArrowUp: Math.max(0, cursor - 1),
      Home: 0,
      End: last,
    }
    if (event.key in moves) setCursor(moves[event.key])
    else if (event.key === "Enter" || event.key === " ") choose(options[cursor].value)
    else if (event.key === "Escape") hide()
    else if (event.key === "Tab") return setOpen(false)
    else return
    event.preventDefault()
  }

  return (
    <div ref={root} className={cn("relative", className)}>
      <SwankButton
        ref={trigger}
        variant={variant}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current?.label ?? value}`}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
          event.preventDefault()
          show()
        }}
      >
        {icon ?? current?.icon}
        {current?.label ?? value}
        <ChevronDown aria-hidden className={cn("text-muted-foreground transition-[rotate] duration-200 motion-reduce:transition-none", open && "rotate-180")} />
      </SwankButton>
      {open && (
        <ul
          ref={list}
          role="listbox"
          tabIndex={-1}
          aria-label={label}
          aria-activedescendant={`${id}-${cursor}`}
          onKeyDown={onKeyDown}
          className={cn(
            "absolute z-30 max-h-64 min-w-44 overflow-auto rounded-xl bg-popover p-1 text-[13px] text-popover-foreground shadow-lg ring-1 ring-border outline-none transition-[opacity,scale] duration-150 ease-out motion-safe:starting:scale-96 motion-safe:starting:opacity-0",
            align === "end" ? "right-0 origin-right" : "left-0 origin-left",
            side === "top" ? "bottom-full mb-1" : "top-full mt-1"
          )}
        >
          {options.map((option, i) => (
            <li
              key={option.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={option.value === value}
              onPointerMove={() => setCursor(i)}
              onClick={() => choose(option.value)}
              className={cn("flex min-h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 whitespace-nowrap [&_svg]:size-3.5 [&_svg]:shrink-0", i === cursor && "bg-accent text-accent-foreground")}
            >
              {option.icon}
              <span>
                <span className="block">{option.label ?? option.value}</span>
                {option.description && <span className="block text-xs text-muted-foreground">{option.description}</span>}
              </span>
              <Check aria-hidden className={cn("ml-auto", option.value !== value && "invisible")} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
