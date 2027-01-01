"use client"

import * as React from "react"
import { MapPin, Pencil, Search, X } from "lucide-react"

import { SwankButton } from "@/components/swank/button"
import { fieldClass, FormField } from "@/components/swank/form-field"
import { IconButton } from "@/components/swank/icon-button"
import { floating, openFrom } from "@/components/swank/popover"
import { Spinner } from "@/components/swank/spinner"
import { TextField } from "@/components/swank/text-field"
import { cn } from "@/lib/utils"

export type Address = {
  /** Street and number. */ street: string
  /** Flat, floor or company. */ extra?: string
  city: string
  postcode: string
  country: string
}

export type AddressSearchProps = {
  label?: string
  /** Looks up addresses for the typed text. Connect your address service here. */
  onSearch: (query: string) => Promise<Address[]>
  /** The chosen address. */
  value?: Address
  onValueChange: (value?: Address) => void
  /** How many letters to wait for before looking. */
  minLength?: number
  placeholder?: string
  className?: string
}

const blank: Address = { street: "", extra: "", city: "", postcode: "", country: "" }

function Lit({ text, query }: { text: string; query: string }) {
  const words = query
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  if (!words.length) return text
  return text.split(new RegExp(`(${words.join("|")})`, "gi")).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="bg-transparent font-semibold text-foreground">
        {part}
      </mark>
    ) : (
      part
    )
  )
}

export function AddressSearch({
  label = "Address",
  onSearch,
  value,
  onValueChange,
  minLength = 3,
  placeholder = "Start with the street",
  className,
}: AddressSearchProps) {
  const id = React.useId()
  const list = React.useRef<HTMLUListElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  const root = React.useRef<HTMLDivElement>(null)
  const asked = React.useRef(0)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const [query, setQuery] = React.useState("")
  const [found, setFound] = React.useState<Address[]>()
  const [state, setState] = React.useState<"idle" | "busy" | "failed">("idle")
  const [open, setOpen] = React.useState(false)
  const [cursor, setCursor] = React.useState(0)
  const [draft, setDraft] = React.useState<Address>()
  const [tried, setTried] = React.useState(false)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  React.useEffect(() => {
    if (open && input.current) openFrom(list.current, input.current.parentElement!)
    else list.current?.hidePopover()
  }, [open])

  const look = (text: string, wait = 220) => {
    clearTimeout(timer.current)
    const turn = ++asked.current
    if (text.trim().length < minLength) {
      setFound(undefined)
      setState("idle")
      setOpen(false)
      return
    }
    setState("busy")
    timer.current = setTimeout(async () => {
      try {
        const result = await onSearch(text.trim())
        // A slower, older answer must not replace a newer one.
        if (turn !== asked.current) return
        setFound(result)
        setCursor(0)
        setState("idle")
        setOpen(true)
      } catch {
        if (turn === asked.current) setState("failed")
      }
    }, wait)
  }
  const focusOn = (selector: string) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(selector)?.focus())
  const stop = () => {
    clearTimeout(timer.current)
    asked.current++
    setState("idle")
    setOpen(false)
  }
  const byHand = (from: Address = { ...blank, street: query }) => {
    stop()
    setTried(false)
    setDraft(from)
    focusOn("form input")
  }
  const choose = (address?: Address) => {
    if (!address) return byHand()
    stop()
    onValueChange(address)
    focusOn("[data-change]")
  }
  const clear = () => {
    setQuery("")
    setFound(undefined)
    onValueChange(undefined)
    focusOn("[role=combobox]")
  }
  const rows = (found?.length ?? 0) + 1
  const go = (next: number) => {
    setCursor(next)
    document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: "nearest" })
  }
  const part = (key: keyof Address, name: string, auto: string, optional?: boolean) => (
    <TextField
      label={name}
      optional={optional}
      autoComplete={auto}
      value={draft?.[key] ?? ""}
      onValueChange={(text) => setDraft({ ...draft!, [key]: text })}
      error={tried && !optional && !draft?.[key]?.trim() ? `Add the ${name.toLowerCase()}` : undefined}
    />
  )

  return (
    <div ref={root} className={cn("w-full text-[13px]", className)}>
      {draft ? (
        <form
          noValidate
          aria-label={label}
          className="space-y-3.5"
          onSubmit={(event) => {
            event.preventDefault()
            setTried(true)
            const missing = (["street", "city", "postcode", "country"] as const).some((key) => !draft[key].trim())
            if (missing) return focusOn("[aria-invalid=true]")
            onValueChange(draft)
            setDraft(undefined)
            focusOn("[data-change]")
          }}
        >
          {part("street", "Street and number", "address-line1")}
          {part("extra", "Flat or floor", "address-line2", true)}
          <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3">
            {part("postcode", "Postcode", "postal-code")}
            {part("city", "City", "address-level2")}
          </div>
          {part("country", "Country", "country-name")}
          <div className="flex justify-end gap-2 pt-0.5">
            <SwankButton
              variant="ghost"
              onClick={() => {
                setDraft(undefined)
                focusOn(value ? "[data-change]" : "[role=combobox]")
              }}
            >
              Cancel
            </SwankButton>
            <SwankButton type="submit" variant="primary">
              Use this address
            </SwankButton>
          </div>
        </form>
      ) : value ? (
        <div role="group" aria-label={label} className="space-y-1.5">
          <p className="leading-5 font-medium">{label}</p>
          <div className="flex items-start gap-3 rounded-xl bg-card p-3 shadow-xs ring-1 ring-border/70 transition-[opacity,translate] duration-300 starting:translate-y-1 starting:opacity-0 motion-reduce:transition-none">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-500/12 text-brand-700 dark:text-brand-300">
              <MapPin aria-hidden className="size-4.5" />
            </span>
            <address className="min-w-0 flex-1 leading-5 text-muted-foreground not-italic">
              <span className="block font-semibold text-foreground">{value.street}</span>
              {value.extra && <span className="block">{value.extra}</span>}
              <span className="block">
                {value.postcode} {value.city}
              </span>
              <span className="block">{value.country}</span>
            </address>
            <span className="flex">
              <IconButton small data-change label="Edit address" onClick={() => byHand({ ...blank, ...value })}>
                <Pencil />
              </IconButton>
              <IconButton small label="Remove address" onClick={clear}>
                <X />
              </IconButton>
            </span>
          </div>
        </div>
      ) : (
        <>
          <FormField label={label} error={state === "failed" ? "The search did not answer. Try again, or type it by hand." : undefined}>
            {(control) => (
              <div className={fieldClass}>
                {state === "busy" ? (
                  <Spinner className="size-3.5 shrink-0" />
                ) : (
                  <Search aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
                )}
                <input
                  {...control}
                  ref={input}
                  role="combobox"
                  aria-expanded={open}
                  aria-autocomplete="list"
                  aria-controls={`${id}-list`}
                  aria-activedescendant={open ? `${id}-${cursor}` : undefined}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={placeholder}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value)
                    look(event.target.value)
                  }}
                  onFocus={() => found && query.trim().length >= minLength && setOpen(true)}
                  onBlur={() => setOpen(false)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setOpen(false)
                    else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault()
                      if (!open) return found ? setOpen(true) : undefined
                      go((cursor + (event.key === "ArrowDown" ? 1 : -1) + rows) % rows)
                    } else if (event.key === "Enter") {
                      event.preventDefault()
                      if (open) choose(found?.[cursor])
                      else look(query, 0)
                    }
                  }}
                  className="h-9 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
                />
              </div>
            )}
          </FormField>
          <button
            type="button"
            onClick={() => byHand()}
            className="relative mt-2 cursor-pointer rounded-sm text-xs text-muted-foreground underline decoration-foreground/25 underline-offset-3 outline-none after:absolute after:-inset-2 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            Type it by hand
          </button>
          <ul
            ref={list}
            id={`${id}-list`}
            popover="manual"
            role="listbox"
            aria-label={`${label}, results`}
            onPointerDown={(event) => event.preventDefault()}
            className={cn(floating(), "max-h-80 w-[anchor-size(width)] min-w-56 overflow-y-auto overscroll-contain p-1")}
          >
            {found?.length === 0 && (
              <li role="presentation" className="px-3 pt-4 pb-3 text-center text-pretty text-muted-foreground">
                No address matches "{query}".
              </li>
            )}
            {found?.map((address, i) => (
              <li
                key={i}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === cursor}
                onPointerMove={() => setCursor(i)}
                onClick={() => choose(address)}
                className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5", i === cursor && "bg-accent")}
              >
                <MapPin
                  aria-hidden
                  className={cn("size-4 shrink-0", i === cursor ? "text-brand-600 dark:text-brand-400" : "text-muted-foreground")}
                />
                <span className="min-w-0 leading-4.5">
                  <span className="block truncate text-foreground/80">
                    <Lit text={address.street} query={query} />
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    <Lit text={`${address.postcode} ${address.city}, ${address.country}`} query={query} />
                  </span>
                </span>
              </li>
            ))}
            <li
              id={`${id}-${rows - 1}`}
              role="option"
              aria-selected={cursor === rows - 1}
              onPointerMove={() => setCursor(rows - 1)}
              onClick={() => choose()}
              className={cn(
                "flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2 text-muted-foreground",
                found?.length && "relative mt-2 before:absolute before:inset-x-1 before:-top-1 before:border-t before:border-border/70",
                cursor === rows - 1 && "bg-accent text-foreground"
              )}
            >
              <Pencil aria-hidden className="size-4 shrink-0 p-px" /> Not listed? Type it by hand
            </li>
          </ul>
          <p role="status" className="sr-only">
            {open && found ? `${found.length} ${found.length === 1 ? "address" : "addresses"} found` : ""}
          </p>
        </>
      )}
    </div>
  )
}
