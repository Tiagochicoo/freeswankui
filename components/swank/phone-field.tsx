"use client"

import * as React from "react"
import { Check, ChevronDown, Search } from "lucide-react"

import { fieldClass, FormField } from "@/components/swank/form-field"
import { floating, openWithArrows } from "@/components/swank/popover"
import { cn } from "@/lib/utils"

export type DialCountry = {
  code: string
  name: string
  dial: string
  /** How the digits are grouped, shortest first. */
  shapes: string[]
  /** Fewest digits in a real number, when shorter than the longest shape. */
  least?: number
}

const list: [string, string, string, string | string[], number?][] = [
  ["AR", "Argentina", "54", ["## ####-####", "# ## ####-####"], 10],
  ["AU", "Australia", "61", "### ### ###"],
  ["AT", "Austria", "43", ["### ######", "### #######"], 9],
  ["BD", "Bangladesh", "880", "####-######"],
  ["BE", "Belgium", "32", ["# ### ## ##", "### ## ## ##"], 8],
  ["BR", "Brazil", "55", ["(##) ####-####", "(##) #####-####"], 10],
  ["CA", "Canada", "1", "(###) ###-####"],
  ["CL", "Chile", "56", "# #### ####"],
  ["CN", "China", "86", "### #### ####"],
  ["CO", "Colombia", "57", "### ### ####"],
  ["CZ", "Czechia", "420", "### ### ###"],
  ["DK", "Denmark", "45", "## ## ## ##"],
  ["EG", "Egypt", "20", "### ### ####"],
  ["FI", "Finland", "358", ["## ### ####", "### ### ####"], 9],
  ["FR", "France", "33", "# ## ## ## ##"],
  ["DE", "Germany", "49", ["### #######", "#### #######"], 10],
  ["GH", "Ghana", "233", "## ### ####"],
  ["GR", "Greece", "30", "### ### ####"],
  ["HK", "Hong Kong", "852", "#### ####"],
  ["HU", "Hungary", "36", "## ### ####"],
  ["IN", "India", "91", "##### #####"],
  ["ID", "Indonesia", "62", ["###-###-###", "###-####-####"], 9],
  ["IE", "Ireland", "353", "## ### ####"],
  ["IL", "Israel", "972", "##-###-####"],
  ["IT", "Italy", "39", ["### ### ###", "### ### ####"], 9],
  ["JP", "Japan", "81", "##-####-####"],
  ["KE", "Kenya", "254", "### ######"],
  ["MY", "Malaysia", "60", ["##-### ####", "##-#### ####"], 9],
  ["MX", "Mexico", "52", "## #### ####"],
  ["MA", "Morocco", "212", "###-######"],
  ["NL", "Netherlands", "31", "# ## ## ## ##"],
  ["NZ", "New Zealand", "64", ["## ### ###", "## ### ####", "## #### ####"], 8],
  ["NG", "Nigeria", "234", "### ### ####"],
  ["NO", "Norway", "47", "### ## ###"],
  ["PK", "Pakistan", "92", "### #######"],
  ["PE", "Peru", "51", "### ### ###"],
  ["PH", "Philippines", "63", "### ### ####"],
  ["PL", "Poland", "48", "### ### ###"],
  ["PT", "Portugal", "351", "### ### ###"],
  ["RO", "Romania", "40", "### ### ###"],
  ["SA", "Saudi Arabia", "966", "## ### ####"],
  ["SG", "Singapore", "65", "#### ####"],
  ["SK", "Slovakia", "421", "### ### ###"],
  ["ZA", "South Africa", "27", "## ### ####"],
  ["KR", "South Korea", "82", "##-####-####"],
  ["ES", "Spain", "34", "### ## ## ##"],
  ["SE", "Sweden", "46", "## ### ## ##"],
  ["CH", "Switzerland", "41", "## ### ## ##"],
  ["TW", "Taiwan", "886", "### ### ###"],
  ["TH", "Thailand", "66", "## ### ####"],
  ["TR", "Türkiye", "90", "### ### ## ##"],
  ["UA", "Ukraine", "380", "## ### ## ##"],
  ["AE", "United Arab Emirates", "971", "## ### ####"],
  ["GB", "United Kingdom", "44", "#### ######"],
  ["US", "United States", "1", "(###) ###-####"],
  ["VN", "Vietnam", "84", "## ### ## ##"],
]

export const dialCountries: DialCountry[] = list.map(([code, name, dial, shapes, least]) => ({ code, name, dial, shapes: [shapes].flat(), least }))

const flagOf = (code: string) => String.fromCodePoint(...[...code].map((letter) => 127397 + letter.charCodeAt(0)))
const places = (shape: string) => shape.split("#").length - 1
const digitsOf = (text: string) => text.replace(/\D/g, "")

function space(digits: string, { shapes }: DialCountry) {
  const shape = shapes.find((one) => places(one) >= digits.length) ?? shapes.at(-1)!
  let used = 0
  let out = ""
  for (const mark of shape) {
    if (used >= digits.length) break
    out += mark === "#" ? digits[used++] : mark
  }
  return out + digits.slice(used)
}

/** Splits "+351912345678" into its country and the digits after the code. `prefer` settles codes that countries share, such as +1. */
export function readPhone(value: string, prefer?: string): { country?: DialCountry; digits: string } {
  const digits = digitsOf(value)
  if (!value.trim().startsWith("+")) return { digits }
  const fits = dialCountries.filter((one) => digits.startsWith(one.dial)).sort((a, b) => b.dial.length - a.dial.length)
  const country = fits.find((one) => one.code === prefer) ?? fits.find((one) => one.code === "US") ?? fits[0]
  return country ? { country, digits: digits.slice(country.dial.length) } : { digits }
}

/** True when the number has as many digits as its country uses. It does not check that the line exists. */
export function isPhoneComplete(value: string) {
  const { country, digits } = readPhone(value)
  if (!country) return false
  const most = places(country.shapes.at(-1)!)
  return digits.length >= (country.least ?? most) && digits.length <= most
}

export type PhoneFieldProps = {
  label: string
  /** The full number, such as "+351912345678". Empty while there are no digits. */
  value: string
  onValueChange: (value: string) => void
  /** Two-letter code of the country to start with. */
  defaultCountry?: string
  /** Limits the list to these two-letter codes. */
  countries?: string[]
  hint?: string
  error?: string
  required?: boolean
  optional?: boolean
  disabled?: boolean
  className?: string
}

export function PhoneField({
  label,
  value,
  onValueChange,
  defaultCountry = "US",
  countries,
  hint,
  error,
  required,
  optional,
  disabled,
  className,
}: PhoneFieldProps) {
  const id = React.useId()
  const panel = React.useRef<HTMLDivElement>(null)
  const field = React.useRef<HTMLInputElement>(null)
  const caret = React.useRef<number | null>(null)
  const [chosen, setChosen] = React.useState(() => readPhone(value).country?.code ?? defaultCountry)
  const [query, setQuery] = React.useState("")
  const [cursor, setCursor] = React.useState(0)

  const open = countries ? dialCountries.filter((one) => countries.includes(one.code)) : dialCountries
  const read = readPhone(value, chosen)
  const country = read.country ?? open.find((one) => one.code === chosen) ?? open[0]
  const text = space(read.digits, country)
  const wanted = query.trim().toLowerCase()
  const found = open.filter(
    (one) =>
      !wanted ||
      one.name.toLowerCase().includes(wanted) ||
      one.code.toLowerCase() === wanted ||
      (digitsOf(wanted) !== "" && one.dial.startsWith(digitsOf(wanted)))
  )

  // Put the caret back after the same digit, because the spaces around it may have moved.
  React.useLayoutEffect(() => {
    if (caret.current === null || !field.current) return
    let at = 0
    for (let left = caret.current; left > 0 && at < text.length; at++) if (/\d/.test(text[at])) left--
    field.current.setSelectionRange(at, at)
    caret.current = null
  })

  const send = (to: DialCountry, digits: string) => {
    // The zero dialed inside a country is dropped after the country code, except in Italy.
    const kept = (to.code === "IT" ? digits : digits.replace(/^0+/, "")).slice(0, places(to.shapes.at(-1)!))
    setChosen(to.code)
    onValueChange(kept ? `+${to.dial}${kept}` : "")
  }
  const pick = (to?: DialCountry) => {
    if (!to) return
    send(to, read.digits)
    panel.current?.hidePopover()
    field.current?.focus()
  }
  const go = (next: number) => {
    setCursor(next)
    panel.current?.querySelectorAll("[role=option]")[next]?.scrollIntoView({ block: "nearest" })
  }

  return (
    <FormField label={label} hint={hint} error={error} required={required} optional={optional} className={className}>
      {(control) => (
        <div className={cn(fieldClass, "gap-0 pl-1")}>
          <button
            type="button"
            disabled={disabled}
            popoverTarget={`${id}-panel`}
            aria-haspopup="listbox"
            aria-label={`Country: ${country.name}, +${country.dial}`}
            onKeyDown={openWithArrows}
            className="relative flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 transition-colors outline-none hover:bg-foreground/5 focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:after:absolute pointer-coarse:after:-inset-y-1.5 pointer-coarse:after:inset-x-0"
          >
            <span aria-hidden className="text-base leading-none">
              {flagOf(country.code)}
            </span>
            <span className="text-muted-foreground tabular-nums">+{country.dial}</span>
            <ChevronDown aria-hidden className="size-3 text-muted-foreground" />
          </button>
          <div
            ref={panel}
            id={`${id}-panel`}
            popover="auto"
            onToggle={(event) => {
              if (event.newState !== "open") return setQuery("")
              const at = open.findIndex((one) => one.code === country.code)
              setCursor(Math.max(0, at))
              requestAnimationFrame(() => panel.current?.querySelectorAll("[role=option]")[at]?.scrollIntoView({ block: "center" }))
              event.currentTarget.querySelector("input")?.focus()
            }}
            className={cn(floating(), "w-72 overflow-hidden")}
          >
            <div className="flex items-center gap-2 border-b border-foreground/8 px-3">
              <Search aria-hidden className="size-3.5 text-muted-foreground" />
              <input
                role="combobox"
                aria-expanded
                aria-controls={`${id}-list`}
                aria-activedescendant={found[cursor] ? `${id}-${found[cursor].code}` : undefined}
                aria-label="Search countries"
                placeholder="Country or code"
                autoComplete="off"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setCursor(0)
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault()
                    pick(found[cursor])
                  } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && found.length) {
                    event.preventDefault()
                    go((cursor + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length)
                  }
                }}
                className="h-10 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
              />
            </div>
            <ul id={`${id}-list`} role="listbox" aria-label="Countries" className="max-h-64 overflow-y-auto overscroll-contain p-1">
              {found.map((one, i) => (
                <li
                  key={one.code}
                  id={`${id}-${one.code}`}
                  role="option"
                  aria-selected={one.code === country.code}
                  onPointerMove={() => setCursor(i)}
                  onClick={() => pick(one)}
                  className={cn(
                    "flex h-8 cursor-pointer items-center gap-2.5 rounded-lg px-2 pointer-coarse:h-10",
                    i === cursor && "bg-accent text-accent-foreground"
                  )}
                >
                  <span aria-hidden className="text-base leading-none">
                    {flagOf(one.code)}
                  </span>
                  <span className="truncate">{one.name}</span>
                  <span className="text-muted-foreground tabular-nums">+{one.dial}</span>
                  {one.code === country.code && <Check aria-hidden strokeWidth={2.5} className="ml-auto size-3.5 shrink-0" />}
                </li>
              ))}
              {!found.length && (
                <li role="presentation" className="px-2 py-6 text-center text-muted-foreground">
                  No country matches "{query}".
                </li>
              )}
            </ul>
          </div>
          <span aria-hidden className="mr-2.5 ml-1 h-4 w-px bg-border" />
          <input
            {...control}
            ref={field}
            type="tel"
            autoComplete="tel"
            disabled={disabled}
            placeholder={country.shapes.at(-1)!.replace(/#/g, "0")}
            value={text}
            onChange={(event) => {
              const typed = event.target.value
              const pasted = /^\s*(\+|00)/.test(typed) ? readPhone(typed.replace(/^\s*00/, "+"), country.code) : undefined
              if (pasted?.country && open.includes(pasted.country)) return send(pasted.country, pasted.digits)
              const before = digitsOf(typed.slice(0, event.target.selectionStart ?? typed.length)).length
              let digits = digitsOf(typed)
              // Deleting only a space or a bracket should take the digit before it too.
              const erased =
                (event.nativeEvent as InputEvent).inputType === "deleteContentBackward" &&
                digits === read.digits &&
                typed.length < text.length &&
                before > 0
              if (erased) digits = digits.slice(0, before - 1) + digits.slice(before)
              caret.current = erased ? before - 1 : before
              send(country, digits)
            }}
            className="h-9 min-w-0 flex-1 bg-transparent tabular-nums outline-none placeholder:text-muted-foreground/60"
          />
          {isPhoneComplete(value) && (
            <Check
              aria-hidden
              strokeWidth={2.5}
              className="size-3.5 shrink-0 text-emerald-600 transition-[scale,opacity] duration-200 dark:text-emerald-400 starting:scale-50 starting:opacity-0 motion-reduce:transition-none"
            />
          )}
        </div>
      )}
    </FormField>
  )
}
