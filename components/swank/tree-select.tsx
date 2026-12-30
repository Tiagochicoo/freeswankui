"use client"

import * as React from "react"
import { Check, ChevronRight, ChevronsUpDown, Minus, Search, X } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { floating, openWithArrows } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type TreeOption = { value: string; label: string; options?: TreeOption[] }

export type TreeSelectProps = {
  label: string
  options: TreeOption[]
  /** The chosen entries at the ends of the branches. A ticked branch adds all of its entries. */
  value: string[]
  onValueChange: (value: string[]) => void
  /** Allows one entry only and closes after the choice. */
  single?: boolean
  /** Values of the branches that start unfolded. */
  defaultOpen?: string[]
  placeholder?: string
  hint?: string
  error?: string
  disabled?: boolean
  className?: string
}

const ends = (option: TreeOption): string[] => (option.options ? option.options.flatMap(ends) : [option.value])

export function TreeSelect({
  label,
  options,
  value,
  onValueChange,
  single,
  defaultOpen = [],
  placeholder = "Choose",
  hint,
  error,
  disabled,
  className,
}: TreeSelectProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const tree = React.useRef<HTMLUListElement>(null)
  const [unfolded, setUnfolded] = React.useState(() => new Set(defaultOpen))
  const [query, setQuery] = React.useState("")
  const [stop, setStop] = React.useState<string>()
  const wanted = query.trim().toLowerCase()
  const picked = new Set(value)

  const share = (option: TreeOption) => {
    const all = ends(option)
    const on = all.filter((one) => picked.has(one)).length
    return on === 0 ? "none" : on === all.length ? "all" : "some"
  }
  // A full branch becomes one chip instead of one for every entry in it.
  const chips = (list: TreeOption[]): TreeOption[] =>
    list.flatMap((option) => (share(option) === "all" ? [option] : option.options ? chips(option.options) : []))
  const fits = (option: TreeOption): boolean => option.label.toLowerCase().includes(wanted) || Boolean(option.options?.some(fits))
  const sift = (list: TreeOption[]): TreeOption[] =>
    !wanted
      ? list
      : list
          .filter(fits)
          .map((option) => (option.options && !option.label.toLowerCase().includes(wanted) ? { ...option, options: sift(option.options) } : option))
  const shown = sift(options)
  const isOpen = (option: TreeOption) => (wanted ? true : unfolded.has(option.value))
  const chosen = chips(options)

  const fold = (option: TreeOption, open: boolean) =>
    setUnfolded((old) => {
      const next = new Set(old)
      if (open) next.add(option.value)
      else next.delete(option.value)
      return next
    })
  const press = (option: TreeOption) => {
    if (single) {
      if (option.options) return fold(option, !isOpen(option))
      onValueChange([option.value])
      return panel.current?.hidePopover()
    }
    const all = ends(option)
    onValueChange(share(option) === "all" ? value.filter((one) => !all.includes(one)) : [...value, ...all.filter((one) => !picked.has(one))])
  }
  const rows = () => [...(tree.current?.querySelectorAll<HTMLElement>("[role=treeitem]") ?? [])]

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>, option: TreeOption) => {
    event.stopPropagation()
    const all = rows()
    const at = all.indexOf(event.currentTarget)
    if (event.key === "ArrowDown") all[at + 1]?.focus()
    else if (event.key === "ArrowUp") at ? all[at - 1].focus() : panel.current?.querySelector("input")?.focus()
    else if (event.key === "Home") all[0].focus()
    else if (event.key === "End") all.at(-1)?.focus()
    else if (event.key === "ArrowRight" && option.options) isOpen(option) ? all[at + 1]?.focus() : fold(option, true)
    else if (event.key === "ArrowLeft")
      option.options && !wanted && isOpen(option)
        ? fold(option, false)
        : event.currentTarget.parentElement?.closest<HTMLElement>("[role=treeitem]")?.focus()
    else if (event.key === "Enter" || event.key === " ") press(option)
    else return
    event.preventDefault()
  }

  const draw = (list: TreeOption[], depth: number, first: boolean): React.ReactNode =>
    list.map((option, i) => {
      const state = share(option)
      return (
        <li
          key={option.value}
          role="treeitem"
          aria-label={option.label}
          aria-expanded={option.options ? isOpen(option) : undefined}
          aria-selected={single ? state === "all" && !option.options : undefined}
          aria-checked={single ? undefined : state === "some" ? "mixed" : state === "all"}
          tabIndex={(stop ? option.value === stop : first && i === 0) ? 0 : -1}
          onFocus={(event) => {
            event.stopPropagation()
            setStop(option.value)
          }}
          onKeyDown={(event) => onKeyDown(event, option)}
          className="outline-none focus-visible:[&>div]:bg-accent focus-visible:[&>div]:outline-2 focus-visible:[&>div]:-outline-offset-1 focus-visible:[&>div]:outline-ring"
        >
          <div
            onClick={() => press(option)}
            className="flex h-8 cursor-pointer items-center gap-2 rounded-lg pr-2 transition-colors duration-100 select-none hover:bg-accent pointer-coarse:h-10"
            style={{ paddingLeft: 4 + depth * 18 }}
          >
            <span
              aria-hidden
              onClick={(event) => {
                if (!option.options) return
                event.stopPropagation()
                fold(option, !isOpen(option))
              }}
              className={cn(
                "-mr-1 flex size-6 shrink-0 items-center justify-center rounded-sm text-muted-foreground hover:text-foreground",
                !option.options && "invisible"
              )}
            >
              <ChevronRight
                className={cn("size-3.5 transition-[rotate] duration-200 motion-reduce:transition-none", isOpen(option) && "rotate-90")}
              />
            </span>
            {!single && (
              <span
                aria-hidden
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-[min(5px,var(--radius,5px))] ring-1 transition-colors duration-150",
                  state === "none" ? "bg-background ring-foreground/20 dark:bg-input/30" : "bg-primary text-primary-foreground ring-primary"
                )}
              >
                {state === "all" && <Check strokeWidth={3} className="size-3" />}
                {state === "some" && <Minus strokeWidth={3} className="size-3" />}
              </span>
            )}
            <span className={cn("min-w-0 flex-1 truncate", option.options && "font-medium")}>{option.label}</span>
            {option.options && !single && (
              <span className="text-xs text-muted-foreground tabular-nums">
                {ends(option).filter((one) => picked.has(one)).length}/{ends(option).length}
              </span>
            )}
            {single && state === "all" && !option.options && <Check aria-hidden strokeWidth={2.5} className="size-3.5 shrink-0" />}
          </div>
          {option.options && isOpen(option) && <ul role="group">{draw(option.options, depth + 1, false)}</ul>}
        </li>
      )
    })

  return (
    <FormField label={label} hint={hint} error={error} className={className}>
      {(control) => (
        <>
          <div
            className={cn(
              fieldClass,
              "relative flex-wrap gap-1.5 py-1.5 pr-9 pl-1.5 has-[>button:focus-visible]:ring-foreground/45 has-[>button:focus-visible]:outline-ring/30 has-[>:popover-open]:ring-foreground/45",
              disabled && "opacity-60"
            )}
          >
            {/* The trigger covers the whole field, and the chips sit on top of it. */}
            <button
              type="button"
              id={control.id}
              aria-describedby={control["aria-describedby"]}
              aria-invalid={control["aria-invalid"]}
              aria-haspopup="tree"
              aria-label={`${label}: ${chosen.length ? chosen.map((one) => one.label).join(", ") : placeholder}`}
              disabled={disabled}
              popoverTarget={`${id}-panel`}
              onKeyDown={openWithArrows}
              className="absolute inset-0 cursor-pointer rounded-lg outline-none"
            />
            <div
              ref={panel}
              id={`${id}-panel`}
              popover="auto"
              onToggle={(event) => {
                if (event.newState !== "open") return setQuery("")
                event.currentTarget.querySelector("input")?.focus()
              }}
              className={cn(floating(), "w-[anchor-size(width)] min-w-64 overflow-hidden")}
            >
              <div className="flex items-center gap-2 border-b border-foreground/8 px-3">
                <Search aria-hidden className="size-3.5 text-muted-foreground" />
                <input
                  aria-label={`Search ${label}`}
                  placeholder="Search"
                  autoComplete="off"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    setStop(undefined)
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown") return
                    event.preventDefault()
                    rows()[0]?.focus()
                  }}
                  className="h-10 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
                />
                {value.length > 0 && !single && (
                  <button
                    type="button"
                    onClick={() => onValueChange([])}
                    className="cursor-pointer rounded-sm text-xs text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Clear
                  </button>
                )}
              </div>
              <ul
                ref={tree}
                role="tree"
                aria-label={label}
                aria-multiselectable={!single}
                className="max-h-72 overflow-y-auto overscroll-contain p-1"
              >
                {draw(shown, 0, true)}
                {!shown.length && (
                  <li role="presentation" className="px-2 py-6 text-center text-muted-foreground">
                    Nothing matches "{query}".
                  </li>
                )}
              </ul>
            </div>
            {!chosen.length && <span className="pointer-events-none px-1.5 text-muted-foreground">{placeholder}</span>}
            {single
              ? chosen.slice(0, 1).map((one) => (
                  <span key={one.value} className="pointer-events-none truncate px-1.5">
                    {one.label}
                  </span>
                ))
              : chosen.map((one) => (
                  <span
                    key={one.value}
                    className="pointer-events-none relative inline-flex h-6 max-w-full items-center gap-0.5 rounded-[min(5px,var(--radius,5px))] bg-foreground/7 pr-0.5 pl-2 text-xs font-medium transition-[scale,opacity] duration-200 dark:bg-white/12 starting:scale-90 starting:opacity-0 motion-reduce:transition-none"
                  >
                    <span className="truncate">{one.label}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${one.label}`}
                      disabled={disabled}
                      onClick={() => {
                        const all = ends(one)
                        onValueChange(value.filter((item) => !all.includes(item)))
                      }}
                      className="pointer-events-auto relative cursor-pointer rounded-sm p-0.5 text-muted-foreground outline-none after:absolute after:-inset-1 hover:bg-foreground/10 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X aria-hidden className="size-3" />
                    </button>
                  </span>
                ))}
            <ChevronsUpDown aria-hidden className="pointer-events-none absolute top-1/2 right-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
          </div>
        </>
      )}
    </FormField>
  )
}
