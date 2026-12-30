"use client"

import * as React from "react"
import { Check, ChevronDown } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { aim, floating, openWithArrows, type Placement } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type MenuOption<T extends string> = {
  value: T
  label?: string
  icon?: React.ReactNode
  description?: string
  disabled?: boolean
}

/** The list that MenuSelect and Select open. Point a button at it with `popoverTarget`. */
export function OptionList<T extends string>({
  id,
  label,
  options,
  value,
  onValueChange,
  placement,
  className,
}: {
  id: string
  label: string
  options: readonly MenuOption<T>[]
  value?: T
  onValueChange: (value: T) => void
  placement?: Placement
  className?: string
}) {
  const list = React.useRef<HTMLUListElement>(null)
  const typed = React.useRef({ text: "", at: 0 })
  const [cursor, setCursor] = React.useState(0)
  const name = (option: MenuOption<T>) => option.label ?? option.value
  const go = (index: number) => {
    setCursor(index)
    list.current?.children[index]?.scrollIntoView({ block: "nearest" })
  }
  /** The first option from `index` that can be picked, looking in one direction. */
  const from = (index: number, step: 1 | -1) => {
    for (let i = index; i >= 0 && i < options.length; i += step) if (!options[i].disabled) return i
    return cursor
  }
  const choose = (option?: MenuOption<T>) => {
    if (!option || option.disabled) return
    onValueChange(option.value)
    list.current?.hidePopover()
  }
  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Tab") return list.current?.hidePopover()
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const fresh = event.timeStamp - typed.current.at > 700
    if (event.key === "ArrowDown") go(from(cursor + 1, 1))
    else if (event.key === "ArrowUp") go(from(cursor - 1, -1))
    else if (event.key === "Home" || event.key === "PageUp") go(from(0, 1))
    else if (event.key === "End" || event.key === "PageDown") go(from(options.length - 1, -1))
    else if (event.key === "Enter" || (event.key === " " && fresh)) choose(options[cursor])
    else if (event.key.length === 1) {
      const text = (fresh ? "" : typed.current.text) + event.key.toLowerCase()
      typed.current = { text, at: event.timeStamp }
      // The same letter again steps through the options that start with it.
      const same = [...text].every((letter) => letter === text[0])
      const start = same ? cursor + 1 : cursor
      const match = options
        .map((_, i) => (start + i) % options.length)
        .find((i) => !options[i].disabled && name(options[i]).toLowerCase().startsWith(same ? text[0] : text))
      if (match !== undefined) go(match)
    } else return
    event.preventDefault()
    event.stopPropagation()
  }
  return (
    <ul
      ref={list}
      id={id}
      popover="auto"
      role="listbox"
      tabIndex={-1}
      aria-label={label}
      aria-activedescendant={`${id}-${cursor}`}
      onKeyDown={onKeyDown}
      onToggle={(event) => {
        if (event.newState !== "open") return
        aim(event.currentTarget)
        event.currentTarget.focus({ preventScroll: true })
        const at = options.findIndex((option) => option.value === value)
        go(at < 0 ? from(0, 1) : at)
      }}
      className={cn(floating(placement), "max-h-72 min-w-44 overflow-y-auto overscroll-contain p-1", className)}
    >
      {options.map((option, i) => (
        <li
          key={option.value}
          id={`${id}-${i}`}
          role="option"
          aria-selected={option.value === value}
          aria-disabled={option.disabled}
          onPointerMove={() => !option.disabled && i !== cursor && setCursor(i)}
          onClick={() => choose(option)}
          className={cn(
            "flex min-h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left leading-5 select-none pointer-coarse:min-h-10 [&_svg]:size-3.5 [&_svg]:shrink-0",
            option.disabled ? "cursor-default opacity-45" : i === cursor && "bg-accent text-accent-foreground",
            option.description && "items-start [&>svg]:mt-[3px]"
          )}
        >
          {option.icon}
          <span className="min-w-0 flex-1">
            <span className={cn("block truncate", option.description && "font-medium")}>{name(option)}</span>
            {option.description && <span className="block text-xs leading-4 text-pretty text-muted-foreground">{option.description}</span>}
          </span>
          <Check aria-hidden strokeWidth={2.5} className={cn("ml-1", option.value !== value && "invisible")} />
        </li>
      ))}
    </ul>
  )
}

export type MenuSelectProps<T extends string> = {
  label: string
  icon?: React.ReactNode
  options: readonly (T | MenuOption<T>)[]
  value: T
  onValueChange: (value: T) => void
  align?: "start" | "end"
  side?: "top" | "bottom"
  variant?: "outline" | "ghost"
  disabled?: boolean
  className?: string
}

/** A compact select: a button with a listbox. Arrow keys, Home, End, type-ahead, Enter and Escape work. */
export function MenuSelect<T extends string>({
  label,
  icon,
  options: given,
  value,
  onValueChange,
  align = "start",
  side = "bottom",
  variant = "outline",
  disabled,
  className,
}: MenuSelectProps<T>) {
  const id = React.useId()
  const options = given.map((option): MenuOption<T> => (typeof option === "string" ? { value: option } : option))
  const current = options.find((option) => option.value === value)
  return (
    <div className={cn("relative", className)}>
      <SwankButton
        variant={variant}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-label={`${label}: ${current?.label ?? value}`}
        popoverTarget={id}
        onKeyDown={openWithArrows}
        className="max-w-full"
      >
        {icon ?? current?.icon}
        <span className="truncate">{current?.label ?? value}</span>
        <ChevronDown aria-hidden className="-mr-0.5 text-muted-foreground" />
      </SwankButton>
      <OptionList id={id} label={label} options={options} value={value} onValueChange={onValueChange} placement={`${side}-${align}`} />
    </div>
  )
}
